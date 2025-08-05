function bonsai_chat() {

	try {
		load();
	} catch (e) {
		log('Error loading snd_xplore_glasses: ' + e);
		log(e);
	}

	function log(message) {
		/* eslint-disable no-console */
		if (typeof console == "object" && typeof console.log == 'function') {
			console.log(message);
		}
	}

	function load() {
		var top = window.top;
		var icon = "fire-fill";
		var title = "Bons.AI: Your personal Assistant";
		var id = 'bonsai_chat_icon';
		var isPolaris = top.NOW && top.NOW.hasOwnProperty('isPolarisWrapper') && top.NOW.isPolarisWrapper;
		var isUI16 = !isPolaris && top.hasOwnProperty('$j') && top.$j('.navpage-header-content').length > 0;

		// if the user has the icon in the concourse_header UI Macro then exit here
		if (top.window.document.querySelector('#' + id)) {
			return;
		}

		injectPolaris();

		function injectPolaris() {

			var path = [
				'macroponent-f51912f4c700201072b211d4d8c26010', 'shadowRoot',
				'sn-polaris-layout', 'shadowRoot',
				'sn-polaris-header', 'shadowRoot'
			];
			var script_bonsai = 'var dialog = new GlideDialogWindow(\'activity_related_info\');\n' + 'dialog.setSize(\'600\', \'600\');\n' + 'dialog.render();\n' + 'console.log(\'[Bons.AI] Hello!\');';

			// now-tooltip doesn't seem to work with injection this way, so title is used on the span instead
			var button = $j(
				'<span' +
				' role="button"' +
				' tabindex="0"' +
				' id="' + id + '" aria-label="' + title + '"' +
				' class="contextual-zone-button polaris-enabled"' +
				' style="margin-inline-start: 0.5rem; margin-inline-end: -0.5rem; border: none; outline: none;"' +
				' onclick="MyWindow=window.open(\'ui_page.do?sys_id=453ec99e8372ae102974c530ceaad31d\', \'MyWindow\', \'resizable=0,width=400,height=530\'); return false"' +
				' title="' + title + '" ' +
				' aria-describedby="contextual_zone_' + id + '_button"' +
				' aria-expanded="false">' +
				'<now-icon class="contextual-zone-icon"' +
				' icon="' + icon + '" dir="ltr">' +
				'</now-icon>' +
				'<now-tooltip id="' + id + '-tooltip"' +
				' aria-label="' + title + '"' +
				' style="border: none; outline: none;"' +
				' role="tooltip" dir="ltr" aria-hidden="true">' +
				'</now-tooltip>' +
				'</span>');
			var target = findElement(path.concat('.search-container'), top.window.document) ||
				findElement(path.concat('.polaris-search'), top.window.document);
			if (typeof target === 'string') {
				log(string);
			} else if (target) {
				target = $j(target);
				if (target.hasClass('search-container')) {
					target.prepend(button); // search container is row-reversed so this will be last
				} else {
					target.after(button);
				}
				log('Loaded Bons.AI for Next Experience');
			}
		}

		function findElement(path, el) {
			path.forEach(function(dir, i) {
				if (!el) return;
				el = dir == 'shadowRoot' ? el.shadowRoot : el.querySelector(dir);
				if (!el) {
					return 'Bons.AI could not be injected. Unable to find element ' + i + ' (' + dir + ') for path ' + path.join('/');
				}
			});
			return el;
		}
	}
}

if (typeof jQuery === 'function') {
	jQuery(document).ready(bonsai_chat);
}
