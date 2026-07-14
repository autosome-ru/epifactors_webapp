import "jquery";
import "bootstrap";
import { initBootstrapWidgets } from "./initializers/bootstrap";

import "select2"

// Tablesorter should be loaded before calling `.tablesorter()`
import "./initializers/tablesorter"

import "./features/animate_svg"
import "./features/epigenes"
import "./features/expression_table"
import "./features/formatters"
import "./features/select_columns"
import "./features/tablesorter_defaults"

document.addEventListener('DOMContentLoaded', (ev) => initBootstrapWidgets(document));
