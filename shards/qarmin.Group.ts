function krokiet(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'qarmin',
			repo: 'czkawka',
		},
		urls: [
			`https://github.com/qarmin/czkawka/releases/download/{version}/windows_krokiet_on_windows_skia_${file}.exe`,
		],
	});
}

export default {
	'qarmin.czkawka.gui': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'qarmin',
			repo: 'czkawka',
		},
		urls: [
			{
				url: 'https://github.com/qarmin/czkawka/releases/download/{version}/windows_czkawka_gui_gtk_412.zip',
				overrides: {
					Architecture: 'neutral',
				},
			},
		],
	}),
	'qarmin.krokiet': krokiet('opengl'),
	'qarmin.krokiet.vulkan': krokiet('vulkan'),
};
