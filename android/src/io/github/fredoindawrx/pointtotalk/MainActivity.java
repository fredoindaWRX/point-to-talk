package io.github.fredoindawrx.pointtotalk;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.print.PrintManager;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Locale;
import java.util.Set;

/* The whole app is the offline page in assets/. This class only gives it the phone's own
   speech engine, the print screen, and a way to open outside links in the browser. */
public class MainActivity extends Activity {
    private WebView web;
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;
    private int utterances = 0;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        if (Build.VERSION.SDK_INT >= 21) getWindow().setStatusBarColor(Color.parseColor("#0a5f63"));

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // favourites and settings, kept on the phone
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportMultipleWindows(false);
        web.addJavascriptInterface(new Bridge(), "PTTAndroid");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return open(r.getUrl()); }
            @SuppressWarnings("deprecation")
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, String url) { return open(Uri.parse(url)); }
        });
        setContentView(web);

        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            @Override public void onInit(int status) {
                ttsReady = status == TextToSpeech.SUCCESS;
                runOnUiThread(new Runnable() { @Override public void run() {
                    web.evaluateJavascript("window.__pttVoicesReady && window.__pttVoicesReady()", null);
                } });
            }
        });

        if (saved != null) web.restoreState(saved);
        else web.loadUrl("file:///android_asset/index.html");
    }

    // anything that is not the app itself (a donation link, say) opens in the phone's browser
    private boolean open(Uri u) {
        if ("file".equals(u.getScheme())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { /* no app for it */ }
        return true;
    }

    @Override
    protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }

    @Override
    public void onBackPressed() {
        // close an open window in the app first; leave the app only when nothing is open
        web.evaluateJavascript("(function(){var d=document.querySelectorAll('dialog[open]');if(!d.length)return false;d[d.length-1].close();return true;})()",
            new android.webkit.ValueCallback<String>() { @Override public void onReceiveValue(String v) {
                if (!"true".equals(v)) MainActivity.super.onBackPressed();
            } });
    }

    @Override
    protected void onPause() { super.onPause(); if (tts != null) tts.stop(); }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (web != null) web.destroy();
        super.onDestroy();
    }

    private class Bridge {
        // voices that work without internet, as JSON: [{name, lang, def}]
        @JavascriptInterface
        public String voices() {
            JSONArray out = new JSONArray();
            if (!ttsReady) return out.toString();
            try {
                Voice def = Build.VERSION.SDK_INT >= 21 ? tts.getDefaultVoice() : null;
                Set<Voice> all = Build.VERSION.SDK_INT >= 21 ? tts.getVoices() : null;
                if (all != null) {
                    for (Voice v : all) {
                        if (v.isNetworkConnectionRequired()) continue;
                        Set<String> f = v.getFeatures();
                        if (f != null && f.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                        JSONObject o = new JSONObject();
                        o.put("name", v.getName());
                        o.put("lang", v.getLocale().toLanguageTag());
                        o.put("def", def != null && def.getName().equals(v.getName()));
                        out.put(o);
                    }
                }
            } catch (Exception e) { /* fall through to what we have */ }
            return out.toString();
        }

        @JavascriptInterface
        public boolean speak(String text, String voiceName, String lang, float rate, boolean flush) {
            if (!ttsReady || text == null) return false;
            try {
                boolean set = false;
                if (voiceName != null && !voiceName.isEmpty()) {
                    for (Voice v : tts.getVoices()) if (v.getName().equals(voiceName)) { set = tts.setVoice(v) == TextToSpeech.SUCCESS; break; }
                }
                if (!set && lang != null) tts.setLanguage(Locale.forLanguageTag(lang));
                tts.setSpeechRate(rate > 0 ? rate : 1f);
                int mode = flush ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD;
                return tts.speak(text, mode, null, "ptt" + (utterances++)) == TextToSpeech.SUCCESS;
            } catch (Exception e) { return false; }
        }

        @JavascriptInterface
        public void stop() { if (tts != null) tts.stop(); }

        @JavascriptInterface
        public boolean speaking() { return tts != null && tts.isSpeaking(); }

        // the phone's own print screen, which can also save a PDF
        @JavascriptInterface
        public void print() {
            runOnUiThread(new Runnable() { @Override public void run() {
                PrintManager pm = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                if (pm != null) pm.print("Point to Talk", web.createPrintDocumentAdapter("Point to Talk"), null);
            } });
        }
    }
}
