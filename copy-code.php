<?php
/**
 * Plugin Name: Copy Code
 * Plugin URI: https://github.com/CVHowlader/copy-code
 * Description: Adds a copy button to WordPress Code blocks for easy code copying.
 * Version: 1.0.0
 * Author: CVHowlader
 * Author URI: https://github.com/CVHowlader
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: copy-code
 */

declare(strict_types=1);

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Main plugin class
 */
class Copy_Code {
    /**
     * Plugin version
     */
    const VERSION = '1.0.0';

    /**
     * Initialize the plugin
     */
    public function __construct() {
        add_action('wp_enqueue_scripts', array($this, 'enqueue_assets'));
        add_filter('render_block', array($this, 'filter_code_block'), 10, 2);
    }

    /**
     * Enqueue plugin assets
     */
    public function enqueue_assets(): void {
        // Only enqueue on front-end
        if (is_admin()) {
            return;
        }

        $plugin_url = plugin_dir_url(__FILE__);
        $plugin_version = self::VERSION;

        // Enqueue CSS
        wp_enqueue_style(
            'copy-code-style',
            $plugin_url . 'assets/index.css',
            array(),
            $plugin_version
        );

        // Enqueue JavaScript
        wp_enqueue_script(
            'copy-code-script',
            $plugin_url . 'assets/index.js',
            array(),
            $plugin_version,
            true
        );
    }

    /**
     * Filter Code block output to add copy button
     *
     * @param string $block_content The block content.
     * @param array  $block         The block data.
     * @return string Modified block content.
     */
    public function filter_code_block(string $block_content, array $block): string {
        // Only process core/code blocks
        if (!isset($block['blockName']) || $block['blockName'] !== 'core/code') {
            return $block_content;
        }

        // Extract code content from block
        $code_content = '';
        if (isset($block['innerContent'][0])) {
            $code_content = $block['innerContent'][0];
            // Remove HTML tags to get plain code
            $code_content = html_entity_decode(strip_tags($code_content), ENT_QUOTES | ENT_HTML5, 'UTF-8');
        }

        // If no code content, return original
        if (empty($code_content)) {
            return $block_content;
        }

        // Escape code content for HTML attribute
        $escaped_code = esc_attr($code_content);

        // Copy icon SVG
        $copy_icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>';

        // Checkmark icon SVG
        $checkmark_icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';

        // Build copy button HTML
        $copy_button = sprintf(
            '<button type="button" class="copy-code-button" data-code="%s" aria-label="%s" title="%s">%s</button>',
            $escaped_code,
            esc_attr__('Copy code to clipboard', 'copy-code'),
            esc_attr__('Copy code to clipboard', 'copy-code'),
            $copy_icon
        );

        // Wrap the block content and add button
        // Find the closing tag of the code block wrapper
        $wrapped_content = '<div class="copy-code-wrapper">' . $block_content . $copy_button . '</div>';

        return $wrapped_content;
    }
}

// Initialize the plugin
new Copy_Code();
