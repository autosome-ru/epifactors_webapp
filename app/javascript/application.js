import $ from "jquery";
import "bootstrap";
import { initBootstrapWidgets } from "./initializers/bootstrap";

// For old code, Bootstrap 3 and inline-scripts
window.$ = $;
window.jQuery = $;

import "select2"

import "jquery-ui/ui/widgets/datepicker"
import "jquery-ui/ui/widgets/slider"
import "jquery-ui/ui/widgets/spinner"

// Tablesorter should be loaded before calling `.tablesorter()`
import "./vendor/tablesorter"

import "./features/animate_svg"
import "./features/epigenes"
import "./features/expression_table"
import "./features/formatters"
import "./features/select_columns"
import "./features/tablesorter_defaults"

document.addEventListener('DOMContentLoaded', initBootstrapWidgets);
