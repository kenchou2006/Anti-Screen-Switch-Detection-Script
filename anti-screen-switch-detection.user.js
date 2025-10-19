// ==UserScript==
// @name         Anti Screen Switch Detection Script
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  try to take over the world!
// @author       kenchou2006
// @match        *://*/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        none
// @updateURL    https://raw.githubusercontent.com/kenchou2006/Anti-Screen-Switch-Detection-Script/main/anti-screen-switch-detection.user.js
// @downloadURL  https://raw.githubusercontent.com/kenchou2006/Anti-Screen-Switch-Detection-Script/main/anti-screen-switch-detection.user.js
// ==/UserScript==

(function () {
    "use strict";
    Object.defineProperty(window, "onblur", {
        value: null,
        writable: false,
    });
    Object.defineProperty(document, "onblur", {
        value: null,
        writable: false,
    });
    Object.defineProperty(window, "onmouseleave", {
        value: null,
        writable: false,
    });
    Object.defineProperty(document, "onmouseleave", {
        value: null,
        writable: false,
    });
    Object.defineProperty(window, "onvisibilitychange", {
        value: null,
        writable: false,
    });
    Object.defineProperty(document, "onvisibilitychange", {
        value: null,
        writable: false,
    });

    const originalEventTargetAddEventListener =
        EventTarget.prototype.addEventListener;
    const originalHTMLElementAddEventListener =
        HTMLElement.prototype.addEventListener;
    const originalWindowAddEventListener = Window.prototype.addEventListener;
    const originalDocumentAddEventListener = Document.prototype.addEventListener;

    function allowCall(eventName) {
        return (
            eventName !== "visibilitychange" &&
            eventName !== "focus" &&
            eventName !== "focusin" &&
            eventName !== "focusout" &&
            eventName !== "blur" &&
            eventName !== "mouseleave"
        );
    }

    EventTarget.prototype.addEventListener = function (eventName, eventHandler) {
        if (allowCall(eventName)) {
            originalEventTargetAddEventListener.call(this, eventName, eventHandler);
        }
    };

    HTMLElement.prototype.addEventListener = function (eventName, eventHandler) {
        if (allowCall(eventName)) {
            originalHTMLElementAddEventListener.call(this, eventName, eventHandler);
        }
    };

    Window.prototype.addEventListener = function (eventName, eventHandler) {
        if (allowCall(eventName)) {
            originalWindowAddEventListener.call(this, eventName, eventHandler);
        }
    };

    Document.prototype.addEventListener = function (eventName, eventHandler) {
        if (allowCall(eventName)) {
            originalDocumentAddEventListener.call(this, eventName, eventHandler);
        }
    };
})();