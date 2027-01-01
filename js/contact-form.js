/*
 * contact-form.js
 * Shared contact / trial-request modal for the AstroIndexer marketing site.
 *
 * Why this exists: the modal markup + submit logic used to live inline in
 * index.html only. Every page now loads this single file so the "Contact Us"
 * footer link (and the "Request Free Trial" CTA) opens the SAME form everywhere
 * instead of falling back to a mailto: link. One source of truth, no per-page
 * copies to drift out of sync.
 *
 * Usage on a page:
 *   1. <script src="js/contact-form.js"></script>  (before </body>)
 *   2. A trigger: <a href="#contact"
 *                    onclick="openContactForm('Contact Us'); return false;">Contact Us</a>
 *
 * The endpoint can be overridden by setting window.ASTROINDEXER_CONTACT_ENDPOINTS
 * before this script loads.
 */
(function () {
    "use strict";

    var CONTACT_FORM_ENDPOINTS = window.ASTROINDEXER_CONTACT_ENDPOINTS || [
        "https://api.astroindexer.com/api/contact",
        "https://astro-indexer-web.vercel.app/api/contact"
    ];

    var TRIAL_SUBJECT = "Free Trial Request";
    // The license service expects the English subject even when the form is translated.
    var contactSubject;
    var FORM_COPY = {
        en: {
            title: "Request a free trial",
            intro: "We’ll email you a .json license file. Your 14 days start when we issue the license. You can scan up to 10 astronomical objects.",
            contact: "Contact us", contactIntro: "We’ll get back to you as soon as possible.",
            name: "Name", nameHint: "Your name", email: "Email", message: "Message",
            trialHint: "I’d like to try AstroIndexer.", contactHint: "How can we help?",
            request: "Request free trial", send: "Send message", sending: "Sending…",
            requested: "Request sent. Check your inbox and spam folder for your license file.",
            sent: "Thank you. Your message was sent.",
            error: "Please try again or email", close: "Close",
            choice: "Email me once when my 14-day trial ends with a short questionnaire and an invitation to buy AstroIndexer.",
            help: "Optional. You can withdraw before then by emailing support from your trial address.",
            withdraw: "Email support",
            privacy: "Privacy policy"
        },
        de: {
            title: "Testlizenz anfordern",
            intro: "Wir senden Ihnen die Lizenzdatei (.json) per E-Mail. Ab Ausstellung der Lizenz können Sie 14 Tage lang bis zu 10 astronomische Objekte scannen.",
            contact: "Kontakt", contactIntro: "Wir melden uns so bald wie möglich bei Ihnen.",
            name: "Name", nameHint: "Ihr Name", email: "E-Mail-Adresse", message: "Nachricht",
            trialHint: "Ich möchte AstroIndexer testen.", contactHint: "Wie können wir Ihnen helfen?",
            request: "Kostenlose Testlizenz anfordern", send: "Nachricht senden", sending: "Wird gesendet…",
            requested: "Anfrage gesendet. Prüfen Sie Ihren Posteingang und den Spam-Ordner auf die E-Mail mit der Lizenzdatei.",
            sent: "Vielen Dank. Ihre Nachricht wurde gesendet.",
            error: "Bitte versuchen Sie es erneut oder schreiben Sie an", close: "Schließen",
            choice: "Ich möchte nach dem 14-tägigen Test einmalig eine E-Mail mit einer kurzen Umfrage und einer Einladung zum Kauf von AstroIndexer erhalten.",
            help: "Freiwillig. Sie können bis dahin per E-Mail von Ihrer Testadresse an den Support widerrufen.",
            withdraw: "Support kontaktieren",
            privacy: "Datenschutz"
        },
        es: {
            title: "Solicitar una prueba gratuita",
            intro: "Te enviaremos la licencia (.json) por correo electrónico. Desde la emisión de la licencia tienes 14 días para analizar hasta 10 objetos astronómicos.",
            contact: "Contacto", contactIntro: "Te responderemos lo antes posible.",
            name: "Nombre", nameHint: "Tu nombre", email: "Correo electrónico", message: "Mensaje",
            trialHint: "Me gustaría probar AstroIndexer.", contactHint: "¿Cómo podemos ayudarte?",
            request: "Solicitar prueba gratuita", send: "Enviar mensaje", sending: "Enviando…",
            requested: "Solicitud enviada. Busca el correo con la licencia en la bandeja de entrada y en la carpeta de spam.",
            sent: "Gracias. Tu mensaje se ha enviado.",
            error: "Vuelve a intentarlo o escribe a", close: "Cerrar",
            choice: "Quiero recibir un solo correo al terminar mi prueba de 14 días con una breve encuesta y una invitación a comprar AstroIndexer.",
            help: "Opcional. Puedes retirar tu consentimiento antes de esa fecha escribiendo a soporte desde la misma dirección.",
            withdraw: "Escribir a soporte",
            privacy: "Política de privacidad"
        }
    };

    // Modal markup, injected once into <body> on load.
    var MODAL_HTML = [
        '<div id="contactModal" style="',
        '    display: none; position: fixed; inset: 0; z-index: 10000;',
        '    background: rgba(0,0,0,0.75); backdrop-filter: blur(8px);',
        '    align-items: center; justify-content: center; padding: 24px;',
        '">',
        '    <div role="dialog" aria-labelledby="contactTitle" style="',
        '        max-width: 480px; width: 100%;',
        '        max-height: 100%; overflow-y: auto; overscroll-behavior: contain;',
        '        background: linear-gradient(180deg, #121c28, #0f1620);',
        '        border: 1px solid rgba(255,255,255,0.08);',
        '        border-radius: 16px; padding: clamp(20px, 5vw, 36px);',
        '        position: relative;',
        '    ">',
        '        <button id="cfClose" type="button" aria-label="Close" onclick="closeContactForm()" style="',
        '            position: absolute; top: 16px; right: 16px;',
        '            background: none; border: none; color: rgba(231,238,248,0.4);',
        '            font-size: 22px; cursor: pointer; line-height: 1;',
        '        ">&times;</button>',
        '        <h2 id="contactTitle" style="',
        '            font-size: 22px; font-weight: 800; color: #e7eef8;',
        '            margin: 0 20px 6px 0;',
        '        ">Get in Touch</h2>',
        '        <p id="cfIntro" style="font-size: 14px; line-height: 1.5; color: rgba(231,238,248,0.8); margin-bottom: 18px;">',
        "            We'll get back to you as soon as possible.",
        '        </p>',
        '        <form id="contactForm" onsubmit="submitContactForm(event)">',
        '            <input id="cfWebsite" name="website" type="text" autocomplete="off" tabindex="-1" aria-hidden="true" style="',
        '                position: absolute; left: -10000px; width: 1px; height: 1px;',
        '                opacity: 0; pointer-events: none;',
        '            ">',
        '            <label id="cfNameLabel" for="cfName" style="display: block; font-size: 13px; font-weight: 600; color: rgba(231,238,248,0.7); margin-bottom: 6px;">Name</label>',
        '            <input id="cfName" type="text" required placeholder="Your name" style="',
        '                width: 100%; padding: 11px 14px; margin-bottom: 16px;',
        '                background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10);',
        '                border-radius: 8px; color: #e7eef8; font-size: 14px; outline: none;',
        '            " onfocus="this.style.borderColor=\'rgba(73,198,191,0.5)\'" onblur="this.style.borderColor=\'rgba(255,255,255,0.10)\'">',
        '            <label id="cfEmailLabel" for="cfEmail" style="display: block; font-size: 13px; font-weight: 600; color: rgba(231,238,248,0.7); margin-bottom: 6px;">Email</label>',
        '            <input id="cfEmail" type="email" required placeholder="your@email.com" style="',
        '                width: 100%; padding: 11px 14px; margin-bottom: 16px;',
        '                background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10);',
        '                border-radius: 8px; color: #e7eef8; font-size: 14px; outline: none;',
        '            " onfocus="this.style.borderColor=\'rgba(73,198,191,0.5)\'" onblur="this.style.borderColor=\'rgba(255,255,255,0.10)\'">',
        '            <label id="cfMessageLabel" for="cfMessage" style="display: block; font-size: 13px; font-weight: 600; color: rgba(231,238,248,0.7); margin-bottom: 6px;">What are you interested in?</label>',
        '            <textarea id="cfMessage" required rows="3" placeholder="e.g. I\'d like to try AstroIndexer for my astrophotography workflow..." style="',
        '                width: 100%; padding: 11px 14px; margin-bottom: 24px;',
        '                background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10);',
        '                border-radius: 8px; color: #e7eef8; font-size: 14px; outline: none;',
        '                resize: vertical; font-family: inherit;',
        '            " onfocus="this.style.borderColor=\'rgba(73,198,191,0.5)\'" onblur="this.style.borderColor=\'rgba(255,255,255,0.10)\'"></textarea>',
        '            <div id="cfTrialChoice" hidden style="margin: -8px 0 24px; font-size: 13px; line-height: 1.5;">',
        '                <label for="cfTrialFollowup" style="display: flex; gap: 10px; align-items: flex-start; cursor: pointer;">',
        '                    <input id="cfTrialFollowup" type="checkbox" autocomplete="off" aria-describedby="cfTrialHelp" style="width: 18px; height: 18px; flex: none; margin-top: 1px; accent-color: var(--accent);">',
        '                    <span id="cfTrialLabel"></span>',
        '                </label>',
        '                <div style="margin: 6px 0 0 28px; color: var(--text-secondary);">',
        '                    <span id="cfTrialHelp"></span>',
        '                    <a id="cfTrialWithdraw" href="mailto:support@astroindexer.com?subject=Unsubscribe" style="color: var(--accent); text-decoration: underline;"></a> ·',
        '                    <a id="cfTrialPrivacy" href="/datenschutz.html" target="_blank" rel="noopener" style="color: var(--accent); text-decoration: underline;"></a>',
        '                </div>',
        '            </div>',
        '            <p id="contactStatus" aria-live="polite" style="',
        '                min-height: 20px; margin: -8px 0 14px;',
        '                font-size: 13px; line-height: 1.45; color: rgba(231,238,248,0.65);',
        '            "></p>',
        '            <button id="contactSubmitButton" type="submit" style="',
        '                width: 100%; padding: 14px;',
        '                background: linear-gradient(135deg, #49c6bf, #2aa39d);',
        '                color: #0b0f14; border: none; border-radius: 10px;',
        '                font-size: 15px; font-weight: 700; cursor: pointer;',
        '                transition: transform 0.15s ease, box-shadow 0.15s ease;',
        '            " onmouseover="this.style.transform=\'translateY(-1px)\';this.style.boxShadow=\'0 8px 24px rgba(73,198,191,0.25)\'"',
        '               onmouseout="this.style.transform=\'\';this.style.boxShadow=\'\'">Send Message</button>',
        '        </form>',
        '    </div>',
        '</div>'
    ].join("\n");

    function injectModal() {
        if (document.getElementById("contactModal")) {
            return;
        }
        var wrapper = document.createElement("div");
        wrapper.innerHTML = MODAL_HTML;
        while (wrapper.firstChild) {
            document.body.appendChild(wrapper.firstChild);
        }
        // Close on backdrop click (must attach after the modal exists in the DOM).
        var modal = document.getElementById("contactModal");
        if (modal) {
            modal.addEventListener("click", function (e) {
                if (e.target === this) {
                    closeContactForm();
                }
            });
        }
    }

    function setContactStatus(message, isError) {
        var status = document.getElementById("contactStatus");
        if (!status) {
            return;
        }
        status.innerHTML = message;
        status.style.color = isError ? "#ff9d8d" : "rgba(231,238,248,0.65)";
    }

    function openContactForm(subject) {
        injectModal();
        var modal = document.getElementById("contactModal");
        var title = document.getElementById("contactTitle");
        if (!modal || !title) {
            return;
        }
        modal.style.display = "flex";
        contactSubject = subject || "Contact Us";
        var trial = contactSubject === TRIAL_SUBJECT;
        var copy = FORM_COPY[document.documentElement.lang] || FORM_COPY.en;
        title.textContent = trial ? copy.title : (contactSubject === "Contact Us" ? copy.contact : contactSubject);
        document.getElementById("cfClose").ariaLabel = copy.close;
        document.getElementById("cfIntro").textContent = trial ? copy.intro : copy.contactIntro;
        document.getElementById("cfNameLabel").textContent = copy.name;
        document.getElementById("cfName").placeholder = copy.nameHint;
        document.getElementById("cfEmailLabel").textContent = copy.email;
        document.getElementById("cfMessageLabel").textContent = copy.message;
        document.getElementById("cfMessage").placeholder = trial ? copy.trialHint : copy.contactHint;
        document.getElementById("contactSubmitButton").textContent = trial ? copy.request : copy.send;
        document.getElementById("cfTrialChoice").hidden = !trial;
        document.getElementById("cfTrialFollowup").checked = false;
        if (trial) {
            document.getElementById("cfTrialLabel").textContent = copy.choice;
            document.getElementById("cfTrialHelp").textContent = copy.help;
            document.getElementById("cfTrialWithdraw").textContent = copy.withdraw;
            document.getElementById("cfTrialPrivacy").textContent = copy.privacy;
        }
        setContactStatus("");
    }

    function closeContactForm() {
        var modal = document.getElementById("contactModal");
        if (modal) {
            modal.style.display = "none";
        }
    }

    async function submitContactForm(e) {
        e.preventDefault();
        var form = document.getElementById("contactForm");
        var button = document.getElementById("contactSubmitButton");
        if (button.disabled) {
            return;
        }
        var name = document.getElementById("cfName").value.trim();
        var email = document.getElementById("cfEmail").value.trim();
        var message = document.getElementById("cfMessage").value.trim();
        var subject = contactSubject;
        var copy = FORM_COPY[document.documentElement.lang] || FORM_COPY.en;
        var website = document.getElementById("cfWebsite").value;

        button.disabled = true;
        button.textContent = copy.sending;
        button.style.opacity = "0.75";
        setContactStatus("");

        try {
            var payload = {
                name: name,
                email: email,
                message: message,
                subject: subject,
                website: website,
                pageUrl: window.location.href
            };
            if (subject === TRIAL_SUBJECT) {
                payload.trialFollowup = document.getElementById("cfTrialFollowup").checked;
            }
            var response = null;
            var result = {};

            for (var i = 0; i < CONTACT_FORM_ENDPOINTS.length; i++) {
                try {
                    response = await fetch(CONTACT_FORM_ENDPOINTS[i], {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(payload)
                    });

                    try {
                        result = await response.json();
                    } catch (parseError) {
                        result = {};
                    }

                    if (response.ok && result.ok === true) {
                        break;
                    }
                } catch (endpointError) {
                    if (i === CONTACT_FORM_ENDPOINTS.length - 1) {
                        throw endpointError;
                    }
                }
            }

            if (!response.ok || result.ok !== true) {
                throw new Error(result.error || "Message delivery failed.");
            }

            if (subject !== contactSubject) return;
            form.reset();
            setContactStatus(subject === TRIAL_SUBJECT ? copy.requested : copy.sent);
        } catch (error) {
            if (subject !== contactSubject) return;
            setContactStatus(
                copy.error + ' <a href="mailto:support@astroindexer.com" style="color:#49c6bf;">support@astroindexer.com</a>.',
                true
            );
        } finally {
            button.disabled = false;
            button.textContent = contactSubject === TRIAL_SUBJECT ? copy.request : copy.send;
            button.style.opacity = "";
        }
    }

    // Close on Escape from anywhere.
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            closeContactForm();
        }
    });

    // Inject as soon as the DOM is ready (script lives at end of <body>, but
    // guard for the case it is loaded in <head> on some future page).
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", injectModal);
    } else {
        injectModal();
    }

    // Inline on* handlers in the markup + footer links call these as globals.
    window.openContactForm = openContactForm;
    window.closeContactForm = closeContactForm;
    window.submitContactForm = submitContactForm;
})();
