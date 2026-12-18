/**
 * Client-Side Controller for Decentralized Crypto Paywall
 * Handles network selection, dynamic QR code generation, Web3 transfers,
 * transaction hash verification, and polling for block confirmations.
 */
(function () {
  'use strict';

  const STORE_WALLET = "0x4370D6c7A90A2f1d57C9788233792152A95204C7";
  const DEFAULT_PRICE = "1.00";
  const DEFAULT_API_BASE = "https://theminiceo.ir";

  function parsePriceToUnits(priceStr, decimals) {
    const clean = String(priceStr || DEFAULT_PRICE).trim();
    const match = clean.match(/^(\d+)(?:\.(\d+))?$/);
    if (!match) {
      return 10n ** BigInt(decimals);
    }
    const whole = BigInt(match[1]);
    const fracDigits = (match[2] || "").slice(0, decimals).padEnd(decimals, "0");
    const frac = fracDigits ? BigInt(fracDigits) : 0n;
    return whole * (10n ** BigInt(decimals)) + frac;
  }

  function resolveVerifyEndpoint(container) {
    if (window.PAYWALL_API_URL) {
      return window.PAYWALL_API_URL;
    }
    if (window.location && (window.location.hostname === "theminiceo.ir" || window.location.hostname === "www.theminiceo.ir")) {
      return "/api/verify-payment";
    }
    const base = (container.dataset.apiBase || DEFAULT_API_BASE).replace(/\/+$/, "");
    return `${base}/api/verify-payment`;
  }

  const NETWORKS = {
    bsc: {
      id: "bsc",
      name: "BNB Smart Chain (BEP-20)",
      nameFa: "بی‌ان‌بی چین (BEP-20) - کمترین کارمزد",
      chainIdHex: "0x38",
      usdtContract: "0x55d398326f99059ff775485246999027b3197955",
      decimals: 18,
      minConfirmations: 3,
    },
    polygon: {
      id: "polygon",
      name: "Polygon PoS (POL)",
      nameFa: "پالیگان (Polygon PoS) - سریع و پایدار",
      chainIdHex: "0x89",
      usdtContract: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
      decimals: 6,
      minConfirmations: 10,
    },
    arbitrum: {
      id: "arbitrum",
      name: "Arbitrum One (L2)",
      nameFa: "آربیتروم (Arbitrum One) - لایه دوم اتریوم",
      chainIdHex: "0xa4b1",
      usdtContract: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
      decimals: 6,
      minConfirmations: 2,
    },
  };

  const I18N = {
    fa: {
      copied: "کپی شد!",
      copyAddr: "کپی آدرس",
      verifying: "در حال استعلام از گره‌های بلاکچین...",
      pending: "تراکنش روی شبکه ارسال شده و در انتظار ثبت در بلاک است. سیستم تا چند ثانیه دیگر مجدداً وضعیت را بررسی می‌کند...",
      pendingTimeout: "تراکنش هنوز در حال دریافت تاییدیه شبکه است. لطفاً حدود ۳۰ ثانیه دیگر دوباره روی دکمه تأیید کلیک کنید.",
      confirmed: "پرداخت {price} تتر با موفقیت تأیید شد! فایل برای دانلود آماده است و نسخه پشتیبان به ایمیل ارسال شد.",
      downloadNow: "دانلود نسخه کامل کتاب (PDF)",
      invalidEmail: "لطفاً یک آدرس ایمیل معتبر وارد کنید.",
      invalidTxHash: "شناسه تراکنش باید یک هش معتبر هگزادسیمال با فرمت 0x باشد (۶۶ کاراکتر).",
      web3NotDetected: "کیف‌پول وب۳ (مانند متامسک) شناسایی نشد. لطفاً مبلغ را دستی انتقال داده و شناسه تراکنش را ثبت فرمایید.",
      web3Error: "خطا در برقراری ارتباط با کیف‌پول:",
      errors: {
        TRANSACTION_NOT_FOUND: "تراکنش روی این شبکه یافت نشد. لطفاً از نهایی شدن تراکنش و انتخاب شبکه درست اطمینان حاصل کنید.",
        TRANSACTION_FAILED: "تراکنش در بلاکچین ناموفق (Reverted) شده است.",
        TRANSACTION_ALREADY_REDEEMED: "این تراکنش قبلاً مصرف شده است و امکان استفاده مجدد ندارد.",
        INSUFFICIENT_AMOUNT: "مبلغ دریافتی کمتر از {price} تتر است.",
        WRONG_RECIPIENT: "آدرس کیف‌پول مقصد با آدرس فروشگاه مطابقت ندارد.",
        INVALID_TOKEN_CONTRACT: "توکن انتقال یافته، قرارداد رسمی تتر (USDT) روی این شبکه نیست.",
        UNSUPPORTED_NETWORK: "شبکه انتخاب شده پشتیبانی نمی‌شود.",
        RATE_LIMIT_EXCEEDED: "تعداد درخواست‌های شما بیش از حد مجاز است. لطفاً کمی بعد تلاش کنید.",
        RPC_CONNECTION_FAILURE: "اختلال موقت در اتصال به نودهای شبکه بلاکچین. لطفاً چند لحظه بعد دوباره تلاش کنید.",
        FILE_NOT_FOUND: "فایل این کتاب در حال حاضر روی سرور موجود نیست؛ تراکنش شما مصرف نشده است.",
      },
    },
    en: {
      copied: "Copied!",
      copyAddr: "Copy Address",
      verifying: "Querying blockchain RPC nodes...",
      pending: "Transaction detected. Waiting for block confirmations (auto-retrying in seconds)...",
      pendingTimeout: "Transaction is still awaiting block confirmations. Please wait ~30 seconds and click Verify again with the same TxHash.",
      confirmed: "Payment of {price} USDT verified successfully! File is ready for download and a backup link was emailed.",
      downloadNow: "Download Full Book (PDF)",
      invalidEmail: "Please provide a valid email address.",
      invalidTxHash: "Transaction hash must be a valid 0x-prefixed 66-character hex string.",
      web3NotDetected: "No Web3 wallet (e.g. MetaMask) detected. Please transfer manually and paste the TxHash.",
      web3Error: "Web3 wallet error:",
      errors: {
        TRANSACTION_NOT_FOUND: "Transaction not found on this chain. Ensure the transaction is mined and correct network is chosen.",
        TRANSACTION_FAILED: "Transaction was reverted on-chain.",
        TRANSACTION_ALREADY_REDEEMED: "This transaction hash has already been redeemed.",
        INSUFFICIENT_AMOUNT: "Transferred amount is less than {price} USDT.",
        WRONG_RECIPIENT: "Recipient address does not match the store wallet.",
        INVALID_TOKEN_CONTRACT: "Transferred token is not genuine USDT on this network.",
        UNSUPPORTED_NETWORK: "The selected network is not supported.",
        RATE_LIMIT_EXCEEDED: "Too many requests. Please wait a moment.",
        RPC_CONNECTION_FAILURE: "Temporary RPC connectivity issue. Please try again in a moment.",
        FILE_NOT_FOUND: "This book file is not currently available in storage; your transaction was not redeemed.",
      },
    },
  };

  function initPaywall(container) {
    if (container.dataset.paywallInitialized) return;
    container.dataset.paywallInitialized = "true";

    const lang = container.dataset.lang === "en" ? "en" : "fa";
    const t = I18N[lang];
    const bookId = container.dataset.bookId || "book";
    const storeWallet = container.dataset.storeWallet || STORE_WALLET;

    const bookPrice = container.dataset.bookPrice || DEFAULT_PRICE;

    const networkSelect = container.querySelector(".js-paywall-network");
    const walletDisplay = container.querySelector(".js-paywall-wallet");
    const copyBtn = container.querySelector(".js-paywall-copy");
    const qrBox = container.querySelector(".js-paywall-qr");
    const emailInput = container.querySelector(".js-paywall-email");
    const txInput = container.querySelector(".js-paywall-tx");
    const verifyBtn = container.querySelector(".js-paywall-verify");
    const web3Btn = container.querySelector(".js-paywall-web3");
    const noticeBox = container.querySelector(".js-paywall-notice");
    const successBox = container.querySelector(".js-paywall-success");
    const downloadCta = container.querySelector(".js-paywall-download-cta");

    let isPolling = false;
    let pollAttempts = 0;
    const MAX_POLLS = 15;

    // Render QR Code
    function updateQr() {
      if (!qrBox) return;
      if (window.PaywallQR && typeof window.PaywallQR.generateQrSvg === "function") {
        qrBox.innerHTML = window.PaywallQR.generateQrSvg(storeWallet, { size: 160 });
      } else {
        qrBox.innerHTML = `<div style="font-family:monospace;font-size:10px;word-break:break-all;padding:10px;">${storeWallet}</div>`;
      }
    }

    updateQr();

    // Copy Wallet Address (preserves SVG icon and supports fallback)
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const labelSpan = copyBtn.querySelector("span");
        const setCopiedState = () => {
          if (labelSpan) {
            const original = labelSpan.textContent;
            labelSpan.textContent = t.copied;
            setTimeout(() => {
              labelSpan.textContent = original;
            }, 2000);
          } else {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = t.copied;
            setTimeout(() => {
              copyBtn.textContent = originalText;
            }, 2000);
          }
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(storeWallet).then(setCopiedState).catch(() => {});
        } else {
          try {
            const ta = document.createElement("textarea");
            ta.value = storeWallet;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            setCopiedState();
          } catch {}
        }
      });
    }

    // Notice display helper
    function showNotice(message, type = "error") {
      if (!noticeBox) return;
      noticeBox.style.display = "flex";
      noticeBox.className = `js-paywall-notice paywall-notice paywall-notice-${type}`;
      noticeBox.innerHTML = message;
    }

    function clearNotice() {
      if (!noticeBox) return;
      noticeBox.style.display = "none";
      noticeBox.innerHTML = "";
    }

    // Web3 One-Click Payment
    if (web3Btn) {
      web3Btn.addEventListener("click", async function () {
        if (!window.ethereum) {
          showNotice(t.web3NotDetected, "warning");
          return;
        }

        const netKey = networkSelect ? networkSelect.value : "bsc";
        const net = NETWORKS[netKey] || NETWORKS.bsc;

        try {
          // 1. Request accounts
          const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
          if (!accounts || accounts.length === 0) return;

          // 2. Switch to selected network
          try {
            await window.ethereum.request({
              method: "wallet_switchEthereumChain",
              params: [{ chainId: net.chainIdHex }],
            });
          } catch (switchErr) {
            console.warn("Chain switch note:", switchErr);
          }

          // 3. Encode ERC20 transfer(address, uint256) using exact BigInt decimal math
          const cleanRecipient = storeWallet.toLowerCase().replace("0x", "").padStart(64, "0");
          const rawAmount = parsePriceToUnits(bookPrice, net.decimals).toString(16).padStart(64, "0");
          const callData = "0xa9059cbb" + cleanRecipient + rawAmount;

          showNotice(t.verifying, "warning");

          const txHash = await window.ethereum.request({
            method: "eth_sendTransaction",
            params: [
              {
                from: accounts[0],
                to: net.usdtContract,
                data: callData,
              },
            ],
          });

          if (txHash && txInput) {
            txInput.value = txHash;
            // Automatically trigger verification
            handleVerification();
          }
        } catch (err) {
          console.error("Web3 payment error:", err);
          showNotice(`${t.web3Error} ${err.message || err}`, "error");
        }
      });
    }

    // Submit & Verification Handler
    async function handleVerification() {
      if (isPolling && pollAttempts > 0) {
        // already in polling loop
      } else {
        clearNotice();
      }

      const email = emailInput ? emailInput.value.trim() : "";
      const txHash = txInput ? txInput.value.trim() : "";
      const network = networkSelect ? networkSelect.value : "bsc";

      if (!email || !email.includes("@")) {
        showNotice(t.invalidEmail, "error");
        return;
      }

      if (!txHash || !/^0x[a-fA-F0-9]{64}$/.test(txHash)) {
        showNotice(t.invalidTxHash, "error");
        return;
      }

      if (verifyBtn) {
        verifyBtn.disabled = true;
        verifyBtn.innerHTML = `<span class="paywall-spinner"></span> <span>${t.verifying}</span>`;
      }

      try {
        const verifyEndpoint = resolveVerifyEndpoint(container);
        const res = await fetch(verifyEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            network: network,
            txHash: txHash,
            bookId: bookId,
            email: email,
          }),
        });

        const data = await res.json().catch(() => ({}));

        if (res.status === 200 && data.success) {
          // Success!
          isPolling = false;
          pollAttempts = 0;
          clearNotice();
          if (noticeBox) noticeBox.style.display = "none";

          if (successBox) {
            successBox.style.display = "block";
            const msgEl = successBox.querySelector(".js-paywall-success-msg");
            if (msgEl) msgEl.innerText = t.confirmed.replace("{price}", bookPrice);
          }

          if (downloadCta && data.downloadUrl) {
            downloadCta.href = data.downloadUrl;
            downloadCta.style.display = "inline-flex";
          }

          // Hide input form
          const formCol = container.querySelector(".js-paywall-form-col");
          if (formCol) formCol.style.display = "none";
          const qrCol = container.querySelector(".js-paywall-qr-col");
          if (qrCol) qrCol.style.display = "none";

          return;
        }

        if (res.status === 202) {
          // Pending confirmations -> auto poll up to MAX_POLLS
          if (pollAttempts < MAX_POLLS) {
            showNotice(
              `<span class="paywall-spinner" style="border-top-color:#d97706;border-color:rgba(217,119,6,0.3)"></span> <span>${t.pending}</span>`,
              "warning"
            );
            isPolling = true;
            pollAttempts++;
            setTimeout(handleVerification, 4000);
            return;
          }

          isPolling = false;
          pollAttempts = 0;
          showNotice(t.pendingTimeout, "warning");
          return;
        }

        // Error handling
        isPolling = false;
        pollAttempts = 0;
        const errKey = data.error;
        const rawErrMsg = (t.errors && t.errors[errKey]) || data.message || `Error (${res.status})`;
        const errMsg = rawErrMsg.replace("{price}", bookPrice);
        showNotice(errMsg, "error");
      } catch (networkErr) {
        console.error("Payment verification network error:", networkErr);
        showNotice(t.errors.RPC_CONNECTION_FAILURE, "error");
      } finally {
        if (!isPolling && verifyBtn) {
          verifyBtn.disabled = false;
          verifyBtn.innerHTML = `<span>${lang === "en" ? "Verify Payment & Unlock" : "تأیید پرداخت و باز کردن دانلود"}</span>`;
        }
      }
    }

    if (verifyBtn) {
      verifyBtn.addEventListener("click", handleVerification);
    }
  }

  // Auto-init on page load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      document.querySelectorAll(".js-paywall-container").forEach(initPaywall);
    });
  } else {
    document.querySelectorAll(".js-paywall-container").forEach(initPaywall);
  }
})();
