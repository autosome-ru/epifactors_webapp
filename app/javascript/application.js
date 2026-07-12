import $ from "jquery";
import { initBootstrapWidgets } from "./initializers/bootstrap";

// For old code, Bootstrap 3 and inline-scripts
window.$ = $;
window.jQuery = $;

// Bootstrap 3 declares $.fn.popover, $.fn.tooltip,
// $.fn.modal and other jQuery-plugins
require("bootstrap/dist/js/bootstrap");

require("select2");

require("jquery-ui/ui/widgets/datepicker");
require("jquery-ui/ui/widgets/slider");
require("jquery-ui/ui/widgets/spinner");

// Tablesorter should be loaded before calling `.tablesorter()`
require("./vendor/tablesorter");

// Прикладной код должен идти после библиотек
require("./features/animate_svg");
require("./features/epigenes");
require("./features/expression_table");
require("./features/formatters");
require("./features/select_columns");
require("./features/tablesorter_defaults");

document.addEventListener('DOMContentLoaded', initBootstrapWidgets);
