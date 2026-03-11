# App Modal

App Modal is a lightweight JavaScript helper for displaying Bootstrap modals in Rails/Hotwire applications. It simplifies modal creation, event handling, and script execution within modal content.

## Features
- Easy modal creation and removal
- Supports custom content and modal sizes
- Executes inline scripts inside modal content
- Handles modal show/hide events

## Installation
Add `app_modal.js` to your project and ensure Bootstrap 5 is loaded on your page.

## Usage
Import and use the `AppModal` object:

```js
import { AppModal } from './app_modal.js'

// Show a modal
AppModal.show({
  content: '<p>Hello, world!</p>',
  size: 'modal-lg', // optional, default is 'modal-md'
  onShow: () => { console.log('Modal shown!') }
})

// Close the modal
AppModal.close()
```

## API
### AppModal.show(options)
- `content`: HTML string for modal body
- `size`: Bootstrap modal size class (e.g., 'modal-md', 'modal-lg')
- `onShow`: Callback function when modal is shown

### AppModal.close(id)
- `id`: Modal element ID (default: 'appModal')

## License
MIT. See LICENSE for details.
