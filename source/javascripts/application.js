//= require govuk_tech_docs

// The theme only collapses top-level sidebar items, so add dropdowns to
// second-level items with children, such as GitHub. Deeper sections stay open.
// Sections containing the current page start open, whether the URL ends in "/"
// or "/index.html".
(function ($) {
  'use strict'

  function normalisePath (path) {
    return path.replace(/\/index\.html$/, '/')
  }

  function pathOf (href) {
    return normalisePath(new URL(href, window.location.href).pathname)
  }

  function containsCurrentPage ($item, currentPath) {
    return $item.find('a[href]').filter(function () {
      return pathOf($(this).attr('href')) === currentPath
    }).length > 0
  }

  $(function () {
    var currentPath = normalisePath(window.location.pathname)

    // The theme's current-link highlight also only matches exact paths.
    $('#toc a[href]').filter(function () {
      var url = new URL($(this).attr('href'), window.location.href)
      return url.hash === '' && normalisePath(url.pathname) === currentPath
    }).addClass('toc-link--in-view').attr('aria-current', 'page')

    // The theme only matches exact paths, so it misses "/" URLs on GitHub Pages.
    $('#toc > ul > li.collapsible').each(function () {
      var $item = $(this)
      if (!$item.hasClass('is-open') && containsCurrentPage($item, currentPath)) {
        $item.children('.collapsible__toggle').trigger('click')
      }
    })

    $('#toc > ul > li > ul > li').each(function (index) {
      var $item = $(this)
      var $link = $item.children('a')
      var $list = $item.children('ul')
      if (!$link.length || !$list.length) return

      var label = $link.text().trim()
      var listId = 'toc-nested-' + index
      var isCurrent = containsCurrentPage($item, currentPath)

      var $label = $('<span class="toc-nested__label"></span>')
      var $button = $('<button type="button" class="toc-nested__toggle"></button>')
        .attr('aria-controls', listId)
        .append($label, '<span class="toc-nested__icon" aria-hidden="true"></span>')

      function setOpen (open) {
        $item.toggleClass('toc-nested--open', open)
        $button.attr('aria-expanded', open ? 'true' : 'false')
        $label.text((open ? 'Collapse ' : 'Expand ') + label)
      }

      $list.attr('id', listId)
      $item.addClass('toc-nested')
      $link.after($button)
      setOpen(isCurrent)

      $button.on('click', function (event) {
        event.preventDefault()
        event.stopPropagation()
        setOpen(!$item.hasClass('toc-nested--open'))
      })
    })
  })
})(jQuery)
