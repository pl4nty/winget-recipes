export default defineShard({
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
});
