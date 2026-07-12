/*
 * tablesorter package specifies
 * dist/js/jquery.tablesorter.combined.js
 * as its main file
 *
 * It already contains:
 *   core
 *   storage
 *   uitheme
 *   columns
 *   filter
 *   stickyHeaders
 *   resizable
 *   saveSort
 */
import "tablesorter";

// Additional widgets missing from combined-bundle
import "tablesorter/dist/js/widgets/widget-filter-formatter-html5.min.js";
import "tablesorter/dist/js/widgets/widget-filter-formatter-jui.min.js";
import "tablesorter/dist/js/widgets/widget-filter-formatter-select2.min.js";

import "tablesorter/dist/js/widgets/widget-output.min.js";
import "tablesorter/dist/js/widgets/widget-columnSelector.min.js";
import "tablesorter/dist/js/widgets/widget-cssStickyHeaders.min.js";
import "tablesorter/dist/js/widgets/widget-formatter.min.js";

import "../features/widget-grouping";
