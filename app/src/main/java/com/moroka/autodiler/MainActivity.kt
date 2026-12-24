package com.moroka.autodiler

import android.app.Activity
import android.os.Bundle
import android.graphics.Color
import android.view.Gravity
import android.view.View
import android.view.WindowManager
import android.widget.TextView
import android.webkit.ConsoleMessage
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient

class MainActivity : Activity() {
    private var web: WebView? = null
    private var errorView: TextView? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN, WindowManager.LayoutParams.FLAG_FULLSCREEN)

        try {
            val browser = WebView(this)
            web = browser
            browser.settings.javaScriptEnabled = true
            browser.settings.domStorageEnabled = true
            browser.settings.allowFileAccess = true
            browser.settings.allowContentAccess = true
            browser.overScrollMode = View.OVER_SCROLL_NEVER
            browser.webChromeClient = object : WebChromeClient() {
                override fun onConsoleMessage(message: ConsoleMessage): Boolean {
                    android.util.Log.e("AutoDilerWeb", "${message.message()} at ${message.sourceId()}:${message.lineNumber()}")
                    return true
                }
            }
            browser.webViewClient = object : WebViewClient() {
                override fun onReceivedError(view: WebView, request: WebResourceRequest, error: WebResourceError) {
                    if (request.isForMainFrame) {
                        showError("Не удалось открыть игровой экран", "Код: ${error.errorCode}\\n${error.description}")
                    }
                }

                override fun onRenderProcessGone(view: WebView, detail: android.webkit.RenderProcessGoneDetail): Boolean {
                    showError("Android WebView завершил работу", "Система остановила процесс отображения игры. Попробуй перезапустить приложение.")
                    return true
                }
            }
            setContentView(browser)
            browser.loadUrl("file:///android_asset/index.html")
            UpdateChecker(this).check()
        } catch (error: Throwable) {
            android.util.Log.e("AutoDiler", "Startup failure", error)
            showError("Ошибка запуска AutoDiler Simulator", error.javaClass.name + ": " + (error.message ?: "без описания"))
        }
    }

    private fun showError(title: String, details: String) {
        try {
            val view = TextView(this)
            view.text = title + "\\n\\n" + details + "\\n\\nОтправь этот экран разработчику."
            view.textSize = 16f
            view.setTextColor(Color.WHITE)
            view.setBackgroundColor(Color.rgb(22, 20, 30))
            view.gravity = Gravity.CENTER
            view.setPadding(32, 32, 32, 32)
            errorView = view
            setContentView(view)
        } catch (ignored: Throwable) {
            android.util.Log.e("AutoDiler", "Could not show diagnostic screen", ignored)
        }
    }

    @Deprecated("Deprecated in Android")
    override fun onBackPressed() {
        val browser = web
        if (browser != null && browser.canGoBack()) browser.goBack() else super.onBackPressed()
    }

    override fun onDestroy() {
        web?.destroy()
        web = null
        super.onDestroy()
    }
}
