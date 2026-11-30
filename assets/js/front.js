;(function() {

  'use strict'

  var gallery = [
    {
      title: '',
      src: '/assets/gallery/village-1280.webp',
      preview: 'data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAAAwBACdASogABUAPsFWokunpSMhsBgIAPAYCWcAygAQ76YCDdrz4dsp3QAA/u6EAGivcbCMroX37SbMexmFAcOTj/i1YE6k8TfqAAAA',
      srcset: '/assets/gallery/village-1280.webp 1280w, /assets/gallery/village-2560.webp 2560w',
      tone: '#333640'
    },
    {
      title: 'July 2025',
      captionInk: '#16232c',
      src: '/assets/gallery/2025-07-20-r0001998-1280.webp',
      preview: 'data:image/webp;base64,UklGRugAAABXRUJQVlA4INwAAAAwBgCdASogABUAPsFSokwnpKMiMBgIAPAYCWIAnTLjfgbUboAHbgPfw7uhZB7x6uOtYNeG6lpZ244AANc0jVDyWmAKFlFTl85lIQwRy2haQS3u01fa7hZWe7e9tam5WwyRvL1tNaBlwPHdlzjeJa5zNw3EEkMoUODMMtwU12V2iJxclxlgzNDyqvW6Jsl8QZ3pVgJQOr9w68wak4k4ZnQt2Z8L0YP2WA0K02uJ6VoKBjOwu/zAY9kGpXxl+ILLWXYsqfzG5zfaJqicQDUfcox9mqHhdVQtODxFAAAA',
      srcset: '/assets/gallery/2025-07-20-r0001998-1280.webp 1280w, /assets/gallery/2025-07-20-r0001998-2560.webp 2560w',
      tone: '#94b8d4'
    },
    {
      title: 'July 2020',
      src: '/assets/gallery/2020-07-13-dsc00639-1280.webp',
      preview: 'data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAABQBACdASogABUAPsFOoUqnpCMhsAgA8BgJYwCsABwrxYu389gH+C4bHAleAP7uoSzTwXRbwAM7SqGqQgmCTM+oWVQnPaf+FyRnat6zLCO9y6bNZL9xepcnDNyYtjbrq/6mIjA8LR+OMQYLVZ/YFaJiBODGb1Cbfh5tSREt40waKmJFL+9w2AjUjRAAAA==',
      srcset: '/assets/gallery/2020-07-13-dsc00639-1280.webp 1280w, /assets/gallery/2020-07-13-dsc00639-2560.webp 2560w',
      tone: '#7c98ba'
    },
    {
      title: 'October 2025',
      captionInk: '#16232c',
      src: '/assets/gallery/2025-10-03-r0002395-1280.webp',
      preview: 'data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAABwBQCdASogABUAPsFQoEqnpKMhsAgA8BgJQBTpsZAcbITL5n7C9pCoMPtFAWQOKZpXTAngAP3eFR0OiiW3QQrT+f8UJIYtsFOVNKVG0aln3Pc4HRKohiV3X4Xdg0WQS2ehUpsqa57Vxq/heLgDycclsE9i6dlF2Azvx8TQDa2q+ySJnzZFtIApsHSsxC1eUp2kWbDWZhYJDIp1lRZM0JdY0uOD9Az6teW/qGTOMe26dJ/Jb5QxyWOjoAAAAA==',
      srcset: '/assets/gallery/2025-10-03-r0002395-1280.webp 1280w, /assets/gallery/2025-10-03-r0002395-2560.webp 2560w',
      tone: '#c0c8d0'
    }
  ]

  var GALLERY_INTERVAL = 10000
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var figure = document.querySelector('#front figure')
  var current = figure.querySelector('img')
  var caption = document.querySelector('figure figcaption')
  var galleryIndex = Math.floor(Math.random() * gallery.length)

  function load(index) {
    var data = gallery[index]

    var image = new Image()
    image.alt = ''

    function scheduleNext() {
      if (!reduceMotion && gallery.length > 1) {
        window.setTimeout(next, GALLERY_INTERVAL)
      }
    }

    image.onload = function() {
      var previous = current
      figure.insertBefore(image, caption)
      current = image
      document.body.style.setProperty('--gallery-tone', data.tone)
      caption.textContent = data.title
      caption.style.color = data.captionInk || ''
      if (reduceMotion) {
        previous.remove()
      } else {
        var fade = image.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 500,
          easing: 'ease'
        })
        fade.onfinish = function() { previous.remove() }
      }
      scheduleNext()
    }
    image.onerror = scheduleNext
    image.sizes = '100vw'
    image.srcset = data.srcset
    image.src = data.src
  }

  function next() {
    galleryIndex = (galleryIndex + 1) % gallery.length
    load(galleryIndex)
  }

  function setupNavHighlight() {
    var nav = document.querySelector('.front-nav')
    var activeLink = null
    var labelRange = document.createRange()

    function highlight(link) {
      nav.classList.toggle('highlight-moving', Boolean(activeLink && link && activeLink !== link))
      nav.classList.toggle('highlight-visible', Boolean(link))
      activeLink = link
      if (!link) return
      // The separator makes some hit areas asymmetric. Follow the label itself.
      labelRange.selectNodeContents(link)
      var label = labelRange.getBoundingClientRect()
      var bounds = nav.getBoundingClientRect()
      var hitArea = link.getBoundingClientRect()
      nav.style.setProperty('--highlight-x', (label.left + label.width / 2 - bounds.left) + 'px')
      nav.style.setProperty('--highlight-y', (hitArea.top + hitArea.height / 2 - bounds.top) + 'px')
      nav.style.setProperty('--label-width', label.width + 'px')
      nav.classList.toggle('highlight-language', link.classList.contains('front-language'))
    }

    nav.addEventListener('pointerover', function(event) {
      var link = event.target.closest('a')
      if (event.pointerType !== 'touch' && link && link !== activeLink) highlight(link)
    })
    nav.addEventListener('pointerleave', function() {
      highlight(nav.querySelector('a:focus-visible'))
    })
    nav.addEventListener('focusin', function(event) {
      if (event.target.matches('a:focus-visible')) highlight(event.target)
    })
    nav.addEventListener('focusout', function(event) {
      if (!nav.contains(event.relatedTarget)) highlight(null)
    })
    window.addEventListener('resize', function() { highlight(activeLink) })
  }

  setupNavHighlight()
  current.src = gallery[galleryIndex].preview
  document.body.style.setProperty('--gallery-tone', gallery[galleryIndex].tone)
  load(galleryIndex)

})()
