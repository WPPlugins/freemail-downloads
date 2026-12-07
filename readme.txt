=== FREEMAIL DOWNLOADS ===
Contributors: ostertagpm
Tags: downloads, email, lead-generation, file-download, forms
Requires at least: 6.0
Requires PHP: 7.4
Tested up to: 7.1
Stable tag: 1.0.8
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Collect an email address before providing a temporary, one-time download link for a file hosted in the site's WordPress Media Library.

== Description ==

FREEMAIL DOWNLOADS lets site owners request a visitor's email address before delivering a temporary download link.

Features:

* A simple email form displayed with a shortcode.
* Download links expire after 24 hours.
* Each generated link can be used once.
* Files must be hosted on the same website and available in the WordPress Media Library.
* Administrators can view recent download requests.
* The sender name and sender email address can be configured in the plugin settings.
* Personal data export and erasure callbacks integrate with WordPress privacy tools.

The plugin does not include an external email delivery service. It uses WordPress' wp_mail() function, so delivery depends on the site's mail configuration.

== Installation ==

1. Upload the `freemail-downloads` folder to the `/wp-content/plugins/` directory, or install the ZIP through the Plugins screen.
2. Activate FREEMAIL DOWNLOADS through the 'Plugins' screen in WordPress.
3. Upload the file you want to offer to the WordPress Media Library.
4. Copy the file URL from the Media Library.
5. Add the shortcode below to a page or post, replacing the example URL:

`[free-downloads url="https://example.com/wp-content/uploads/example.pdf" title="Download my guide"]`

== Shortcode parameters ==

* `url` (required): Full URL of a file hosted on the same website.
* `title` (optional): Heading displayed above the form.
* `button` (optional): Submit button label. Defaults to "Recevoir le lien".

== Privacy ==

The plugin stores the visitor's email address, the requested file URL and the request date in the site's WordPress database. This information is used to send the requested download link and to provide an administration history. Administrators with the appropriate capability can view recent records.

The plugin uses WordPress' `wp_mail()` function. The actual mail transport is determined by the site's hosting provider or mail-related extensions. The plugin itself does not send this data to a separate external service.

Records remain in the database until removed by the site's administrator or through WordPress' personal data erasure tools. The plugin provides personal data exporter and eraser callbacks for the WordPress privacy tools. Temporary download tokens expire after 24 hours.

Site owners should add or adapt the plugin's privacy information in their privacy policy and determine an appropriate data-retention period for their own legal and operational requirements.

== Frequently Asked Questions ==

= Can I use a file hosted on another website? =

No. For security, the file URL must use the same host as the WordPress website and the file must be available in the WordPress Media Library.

= How long does a download link work? =

The generated link expires after 24 hours and can be used once.

= Why did a visitor not receive an email? =

The plugin uses WordPress' `wp_mail()` function. Check your hosting mail configuration or configure a reliable SMTP solution. A successful `wp_mail()` return value means WordPress accepted the message for sending; it does not guarantee inbox delivery.

== Changelog ==

= 1.0.8 =
* Harmonize plugin-specific CSS classes, HTML IDs, and generated identifiers with the Ostertag FREEMAIL DOWNLOADS prefix.
* Keep existing shortcodes, settings, and stored download history compatible.


= 1.0.7 =
* Secure public submissions by validating the selected Media Library attachment with a server-side signature.
* Add nonce verification to temporary download links and bind each link to its authorized attachment.
* Use distinctive OSTERTAG-prefixed identifiers and migrate existing settings and lead-table data without discarding them.

= 1.0.6 =
* Lower the declared minimum PHP version to 7.4 after reviewing the code for PHP 8-only syntax.

= 1.0.5 =
* Fixed shortcode compatibility: both [free-downloads] and [freemail-downloads] are now supported.
* Updated the shortcode registration to match the documented example.

= 1.0.4 =
* Document the intentional database writes and rollback deletions for code review.

= 1.0.3 =
* Synchronize the plugin header version and stable tag.
* Align the plugin display name with the readme.
* Declare compatibility testing target as WordPress 7.1.

= 1.0.2 =
* Align all translation calls with the freemail-downloads text domain.
* Add translator context comments and document intentional public token/status query parameters and streamed file delivery for code review.

= 1.0.1 =
* Fixed plugin class references so activation and initialization target the declared class.
* Reported email delivery failures instead of showing a success message unconditionally.
* Added WordPress personal data exporter and eraser integrations.
* Added privacy policy information and corrected the visitor-facing privacy notice.
* Improved one-time token handling when the media file is unavailable.

= 1.0.0 =
* Initial release.
