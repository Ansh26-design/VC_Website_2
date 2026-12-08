# Google Analytics 4 (GA4) Tracking Documentation

This document describes the implementation, event schema, and tracked actions for Google Analytics 4 (GA4) on the VisCommerce web application.

---

## 1. Setup and Initialization

Google Analytics is configured in the client application using the `react-ga4` package.

### Configuration Helper: `GoogeAnalytics.tsx`
The helper file [GoogeAnalytics.tsx](../../src/GoogeAnalytics.tsx) controls initialization, page view tracking, and scroll depth monitoring.

- **Measurement ID**: Configured via the `VITE_GOOGLE_ANALYTICS_MEASUREMENT_ID` environment variable.
- **Initialization**: Happens automatically on app launch using `ReactGA.initialize(measurementId)`.
- **Debug Mode**: The `debug_mode` parameter is automatically appended to events when running in local development mode (`import.meta.env.DEV`), making events immediately visible in the GA4 **DebugView**.

---

## 2. Automatic and Core Tracking

### Page Views
The `<GoogeAnalytics />` component is mounted globally in `App.tsx` and listens for router location shifts:
- **Event Type**: `pageview`
- **Parameters Sent**:
  - `page`: Page path (e.g. `/spaces365-platform`, `/pricing`)
  - `title`: Current page title (`document.title`)

### Scroll Depth
Tracks user scroll progress on any page at key depth intervals:
- **Thresholds**: 25%, 50%, 75%, 90%, 100%
- **Event Name**: `page_scroll_depth`
- **Parameters Sent**:
  - `scroll_depth`: Depth percentage label (e.g., `50%`)
  - `percent_scrolled`: Numeric percentage (e.g., `50`)
  - `page_path`: Current URL path
  - `page_title`: Document title

---

## 3. Form Funnel Tracking

The **Book a 45-min briefing** consultation form (`/book-demo`) features dedicated, sequential funnel tracking to analyze form engagement.

- **Form Identifier**: `book_demo_form`
- **Destination**: `/api/book-demo`

| Event Name | Trigger Condition | Parameters |
| :--- | :--- | :--- |
| `form_start` | Triggered when the user focuses on any input field in the form for the first time. | `form_id`, `form_name`, `form_destination` |
| `form_submit` | Triggered as soon as the user submits the form (before custom JS validation checks). | `form_id`, `form_name`, `form_destination` |
| `form_success` | Triggered when the server returns a successful HTTP response (200). | `form_id`, `form_name`, `form_destination` |
| `form_error` | Triggered when local custom validation fails, the server responds with an error, or the request throws an exception. | `form_id`, `form_name`, `error_message`, `error_type` |

**Error Types Tracked**:
- `validation_error`: Custom validation failures (missing fields, invalid phone, selected date is in the past).
- `server_error`: Failed server response (status !== 200).
- `network_error`: Network timeouts or exception throws.

---

## 4. Custom Button Click Event Schema

To simplify analysis, all header clicks, CTA clicks, tab adjustments, and layout actions are tracked under a unified custom event: **`button_click`**.

### Standard Parameters:
- `button_name`: Lowercase, snake_case identifier representing the element (e.g. `nav_logo`, `csuite_tab_cro`, `whatsapp_chat`, `demo_launch_web`).
- `button_type`: The category of the clicked item:
  - `navigation`: Standard link navigating between internal pages.
  - `cta`: Call-to-action buttons designed for conversions.
  - `engagement_control`: Tabs, accordions, carousels, and visual selectors.
  - `social` / `contact`: Social media handles, support mail links, or floating chat buttons.
  - `utility`: Helper buttons like mobile hamburger toggle, close modal buttons, etc.
  - `outbound`: External link clicks that lead away from the site.
- `page_path`: Path of the current page (`window.location.pathname`).

---

## 5. Tracked Elements Matrix

Here is the full directory of custom button/action clicks tracked across the application components:

### A. Navigation & Shell
- **Desktop Navigation** (`nav.tsx`):
  - `nav_logo` (`navigation`): Click on main logo home redirect.
  - `nav_item_[item_name]` (`navigation`): Top header nav items (`nav_item_spaces365`, `nav_item_use_cases`, etc.).
  - `nav_book_demo` (`cta`): Clicks on the main header "Book a 45-min briefing" button.
- **Mobile Navigation** (`mobilenav.tsx`):
  - `mobile_nav_logo` (`navigation`): Click on mobile header logo.
  - `mobile_nav_[item_name]` (`navigation`): Clicks on links in the mobile menu overlay.
  - `mobile_nav_book_demo` (`cta`): Clicks on the mobile "Book a 45-min briefing" link button.
  - `mobile_hamburger_open` / `mobile_hamburger_close` (`utility`): Clicks on mobile menu overlay trigger.

### B. Common Layout Elements
- **Footer** (`footer.tsx`):
  - `footer_logo` (`navigation`): Clicks on footer brand logo.
  - `footer_team` (`navigation`): Clicks on team link.
  - `footer_support_email` (`contact`): Support mailto link.
  - `footer_contact_email` (`contact`): General inquiry mailto link.
  - `footer_youtube` (`social`): Links to YouTube channel.
  - `footer_linkedin` (`social`): Links to LinkedIn profile.
- **WhatsApp Widget** (`whatsapp.tsx`):
  - `whatsapp_chat` (`social`): Clicks on the floating green WhatsApp widget.

### C. Home Page & Slider
- **Home Main CTA Clicks** (`Home/index.tsx`):
  - Clicks on Hero Book a 45-min briefing, Hero Video play, Khronos Video play, and Banner Book a 45-min briefing CTA.
- **Before/After Image Slider** (`BeforeAfterSlider.tsx`):
  - `slider_drag_start` (`engagement_control`): Fires once when a user begins dragging the division line.

### D. Specific Pages
- **Demos Page** (`Demos/index.tsx`):
  - `demo_launch_web` (`cta`): Clicks on "Launch Web Demo".
  - `demo_download_windows` (`cta`): Clicks on "Windows download".
  - `demo_download_mac` (`cta`): Clicks on "macOS download".
  - `demo_download_google_play` (`cta`): Clicks on "Get it on Google Play".
- **Pricing Page** (`Pricing/index.tsx`):
  - `pricing_scope_[tier]_row_[index]` (`engagement_control`): Toggling the details under pricing plan scopes. Parameter `action: "expand"` or `action: "collapse"` is included.
- **C-Suite Page** (`CSuite/index.tsx`):
  - `csuite_tab_[role]` (`engagement_control`): Clicks to switch role tabs (`csuite_tab_ceo`, `csuite_tab_cfo`, `csuite_tab_cmo`, etc.).
- **Solutions & Use Cases Page** (`SolutionsUseCases/index.tsx`):
  - `solution_tab_[label]` (`engagement_control`): Clicks to view different tabs.
  - `solutions_scroll_to_[section_id]` (`navigation`): Clicks on sidebar links or card indexes to scroll down the page.
  - `solutions_sidebar_mobile_toggle` (`utility`): Clicks to trigger mobile menu options index.
  - `solutions_sidebar_collapse` / `solutions_sidebar_expand` (`utility`): Clicks to toggle sidebar workspace state.
- **Spaces365 Page** (`Spaces365/index.tsx`):
  - `spaces365_carousel_slide_[index]` (`engagement_control`): Carousel prev/next arrows and indicators navigation.
  - `spaces365_scroll_to_[target]` (`navigation`): Sidebar navigation link clicks.
  - `spaces365_sidebar_mobile_toggle` (`utility`): Clicks on mobile section FAB overlay trigger.
  - `spaces365_sidebar_collapse` / `spaces365_sidebar_expand` (`utility`): Sidebar toggle actions.
  - `spaces365_references_toggle` (`engagement_control`): Clicks to open or collapse the references section.
  - `spaces365_reference_link_[ref_label]` (`outbound`): Outbound links inside the references catalog.
  - `spaces365_arch_tab_[tab_id]` (`engagement_control`): Architectural tabs selection (e.g. `spaces365_arch_tab_web`, `spaces365_arch_tab_native`).

---

## 6. How to Test Locally in GA4 DebugView

Follow these steps to verify that page views, scroll depth, form funnel steps, and custom button clicks are tracked properly:

1. **Verify Environment Variables**:
   In your local `client/.env` file, ensure you have set the GA4 Measurement ID:
   ```env
   VITE_GOOGLE_ANALYTICS_MEASUREMENT_ID=G-XXXXXXXXXX
   ```

2. **Run Local Server**:
   Start the local development server from the `client` directory:
   ```bash
   npm run dev
   ```
   Open the website in your browser (typically `http://localhost:1234`).

3. **Open Google Analytics DebugView**:
   Since the tracking helper automatically appends `debug_mode: true` in local development (`import.meta.env.DEV`), events will stream to your analytics panel in real-time.
   - Go to your [Google Analytics Console](https://analytics.google.com/analytics/web/?authuser=5#/a399668525p543724904).
   - Make sure you are logged in with correct account.
   - Click on **Admin** (bottom left gear icon).
   - Under **Data Display**, click **DebugView**.

4. **Perform Clicks & Interactions**:
   Interact with the local website:
   - **Form Funnel**: Go to `/book-demo`, focus on an input, fill it out, try triggering a validation error (e.g., in Date field), and complete submission.
   - **General Navigation & CTAs**: Click header/footer navigation links, click the WhatsApp float widget, or click download buttons on the `/demos` page.
   - **Interactive Elements**: Drag the Before/After comparison slider divider line, switch leader tabs on `/c-suite`, or toggle plan details scope rows on `/pricing`.

5. **Verify Parameters in DebugView**:
   - In the GA4 DebugView timeline, you will see events like `pageview`, `page_scroll_depth`, `form_start`, `form_submit`, `form_success`, `form_error`, or `button_click`.
   - Click on any event to inspect its custom parameter values (such as `button_name`, `button_type`, `page_path`, `error_message`, or `error_type`) and verify they match the documentation schemas.

---

## 7. How to Verify Production Events in the Dashboard

Once changes are deployed to the live domain (e.g., [viscommerce.com](https://viscommerce.com)), use these methods to check active events and parameters.

### A. Live Interactive Monitoring (Realtime Report)
To observe events as they happen on production:
1. Go to the [Google Analytics Console](https://analytics.google.com/analytics/web/?authuser=5#/a399668525p543724904).
2. Click **Reports** (chart icon on the left-hand navigation sidebar).
3. Select **Realtime** at the top of the menu.
4. Scroll down to the **Event count by Event name** card. As users perform actions on the live site, counters will increment for `button_click`, `form_start`, `form_submit`, `form_success`, etc.
5. Click on any event name within the card to view its corresponding parameter values.

### B. Production Debugging (Google Analytics Debugger Extension)
Because production builds do not send the `debug_mode` flag automatically, you can force live interactions into the GA4 Admin DebugView timeline using browser tools:
1. Install the **Google Analytics Debugger** Chrome Extension.
2. Click the extension icon in the toolbar to turn it **ON**.
3. Open [viscommerce.com](https://viscommerce.com) and click buttons or trigger form steps.
4. Go to **Admin** (gear icon) -> **Data Display** -> **DebugView** in your GA4 Console to see your live events stream.

### C. Standard Engagement Reports (After 24–48 Hours)
To check consolidated metrics:
1. Open the GA4 Console.
2. Go to **Reports** -> **Engagement** -> **Events**. All custom events will display in the main events summary list after aggregation is completed (usually 24–48 hours).

### D. Custom Dimension Registration (Required for Parameter Reports)
GA4 collects custom parameters (like `button_name`, `button_type`, `error_message`, and `error_type`) automatically, but won't let you analyze them inside standard reports until they are registered as Custom Dimensions:
1. Go to **Admin** (gear icon) -> **Data Display** -> **Custom Definitions**.
2. Click **Create custom dimensions**.
3. Register each parameter exactly as shown below:
   - **Dimension Name**: `Button Name` (Scope: `Event`, Event parameter: `button_name`)
   - **Dimension Name**: `Button Type` (Scope: `Event`, Event parameter: `button_type`)
   - **Dimension Name**: `Error Message` (Scope: `Event`, Event parameter: `error_message`)
   - **Dimension Name**: `Error Type` (Scope: `Event`, Event parameter: `error_type`)


