/**
 * Copy Code Plugin JavaScript
 */

(function() {
    'use strict';

    /**
     * Initialize copy functionality
     */
    function initCopyCode() {
        const copyButtons = document.querySelectorAll('.copy-code-button');
        
        if (!copyButtons.length) {
            return;
        }

        copyButtons.forEach(function(button) {
            // Skip if already initialized
            if (button.dataset.initialized === 'true') {
                return;
            }

            button.dataset.initialized = 'true';

            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();

                const codeContent = button.getAttribute('data-code');
                
                if (!codeContent) {
                    return;
                }

                copyToClipboard(codeContent, button);
            });

            // Keyboard support
            button.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    button.click();
                }
            });
        });
    }

    /**
     * Copy text to clipboard
     *
     * @param {string} text - Text to copy
     * @param {HTMLElement} button - Button element to update
     */
    function copyToClipboard(text, button) {
        // Use modern Clipboard API if available
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(function() {
                showSuccess(button);
            }).catch(function(err) {
                console.error('Failed to copy text: ', err);
                fallbackCopy(text, button);
            });
        } else {
            // Fallback for older browsers
            fallbackCopy(text, button);
        }
    }

    /**
     * Fallback copy method for older browsers
     *
     * @param {string} text - Text to copy
     * @param {HTMLElement} button - Button element to update
     */
    function fallbackCopy(text, button) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            const successful = document.execCommand('copy');
            if (successful) {
                showSuccess(button);
            } else {
                console.error('Fallback copy command failed');
            }
        } catch (err) {
            console.error('Fallback copy failed: ', err);
        } finally {
            document.body.removeChild(textArea);
        }
    }

    /**
     * Show success state on button
     *
     * @param {HTMLElement} button - Button element to update
     */
    function showSuccess(button) {
        // Checkmark icon SVG
        const checkmarkIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';

        // Copy icon SVG
        const copyIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>';

        // Add copied class and change icon
        button.classList.add('copied');
        button.innerHTML = checkmarkIcon;
        button.setAttribute('aria-label', 'Code copied to clipboard');
        button.setAttribute('title', 'Code copied to clipboard');

        // Revert after 2 seconds
        setTimeout(function() {
            button.classList.remove('copied');
            button.innerHTML = copyIcon;
            button.setAttribute('aria-label', 'Copy code to clipboard');
            button.setAttribute('title', 'Copy code to clipboard');
        }, 2000);
    }

    // Initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCopyCode);
    } else {
        initCopyCode();
    }

    // Re-initialize for dynamically loaded content (e.g., AJAX)
    if (typeof jQuery !== 'undefined') {
        jQuery(document).on('copy-code-reinit', initCopyCode);
    }
})();
