import $ from "jquery";
// Bootstrap 3 declares $.fn.popover, $.fn.tooltip,
// $.fn.modal and other jQuery-plugins
import "bootstrap";

export function initBootstrapWidgets() {
  $("a[rel~=popover], .has-popover").popover();
  $("a[rel~=tooltip], .has-tooltip").tooltip();
}
