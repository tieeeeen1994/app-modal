let pendingShow = false

const removeExistingModal = id => {
  const existingModal = document.getElementById(id)
  if (existingModal) { existingModal.remove() }
}

const buildModalHTML = (content, size) => `
  <div
    class="modal modal-blur fade"
    id="appModal"
    tabindex="-1"
    role="dialog"
    data-bs-keyboard="false"
    data-bs-backdrop="static"
  >
    <div class="modal-dialog modal-dialog-centered ${size}">
      <div class="modal-content">
        ${content}
      </div>
    </div>
  </div>
`

const executeInlineScripts = modalElement => {
  const scripts = modalElement.querySelectorAll('script')

  scripts.forEach(script => {
    const newScript = document.createElement('script')
    if (script.src) {
      newScript.src = script.src
    }
    else {
      newScript.textContent = script.textContent
    }
    document.head.appendChild(newScript)
    document.head.removeChild(newScript)
  })
}

const registerModalEvents = (modalElement, modal, onShow) => {
  if (typeof onShow === 'function') {
    modalElement.addEventListener('shown.bs.modal', onShow, { once: true })
  }

  modalElement.addEventListener(
    'hidden.bs.modal',
    () => modalElement.remove(),
    { once: true }
  )
}

const AppModal = {
  show({ content = '', size = 'modal-md', onShow = null } = {}) {
    if (pendingShow) {
      return null
    }
    pendingShow = true

    removeExistingModal('appModal')

    document.body.insertAdjacentHTML(
      'beforeend',
      buildModalHTML(content, size)
    )

    const modalElement = document.getElementById('appModal')

    executeInlineScripts(modalElement)

    const modal = new window.bootstrap.Modal(modalElement)
    modal.show()

    modalElement.addEventListener('shown.bs.modal', () => { pendingShow = false }, { once: true })

    registerModalEvents(modalElement, modal, onShow)

    return modal
  },

  close(id = 'appModal') {
    const modalElement = document.getElementById(id)

    if (modalElement) {
      const modalInstance = window.bootstrap.Modal.getInstance(modalElement)
      if (modalInstance) { modalInstance.hide() }
      modalElement.remove()
    }
  }
}

export { AppModal }
