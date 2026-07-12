import $ from "jquery";
import "bootstrap"
import "../vendor/tablesorter";

;(function(epigeneDB, $, undefined){

  $.fn.check = function() {
    this.each(function(ind, el) {
      if (! $(el).is(':checked')) {
        this.click();
      }
    });
  };
  $.fn.uncheck = function() {
    this.each(function(ind, el) {
      if ($(el).is(':checked')) {
        this.click();
      }
    });
  };

  epigeneDB.ui = epigeneDB.ui || {}
  epigeneDB.ui.applyColumnSelector = function() {

    $('.select-columns-btn')
      .popover({
        placement: 'right',
        html: true, // required if content has HTML
        content: '<div id="column-selector-target"></div>'
      }
    )
    .on('shown.bs.popover', function () { // bootstrap popover event triggered when the popover opens
      const $columnSelector = $('#column-selector-target')

      // call this function to copy the column selection code into the popover
      $.tablesorter.columnSelector.attachTo($('table.attach-column-selector'), $columnSelector);
      const buttons_html =  '<div>' +
                          '<a href="#" class="default-columns">Default</a> / ' +
                          '<a href="#" class="hide-all">Hide all</a> / ' +
                          '<a href="#" class="show-all">Show all</a>' +
                          '</div>'
      $columnSelector.prepend($(buttons_html));

      $columnSelector.find('.show-all').click(function(e) {
        e.preventDefault();
        $columnSelector.find('input:checkbox').check();
      });

      $columnSelector.find('.hide-all').click(function(e) {
        e.preventDefault();
        $columnSelector.find('input:checkbox').uncheck();
      });

      $columnSelector.find('.default-columns').click(function(e) {
        e.preventDefault();
        $('table.attach-column-selector thead th').each(function(index, el) {
          const column_index = $(el).data('column');
          const $checkbox = $columnSelector.find('input:checkbox[data-column=' + column_index + ']');
          if ($(el).is('.columnSelector-false')) {
            $checkbox.uncheck();
          } else {
            $checkbox.check();
          }
        });
      });

      $('body').on('click', function(e) {
        if (! $(e.target).closest('#column-selector-target').length ) { // click outside
          $('.select-columns-btn').popover('hide');
        }
      });
    })
    .on('hidden.bs.popover', function () { // bootstrap popover event triggered when the popover opens
      $('body').off('click');
    });
  }
})(window.epigeneDB = window.epigeneDB || {}, $);
