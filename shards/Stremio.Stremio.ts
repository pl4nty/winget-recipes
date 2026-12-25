export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://github.com/Stremio/stremio-shell/tags.atom',
		regex: /releases\/tag\/v(4\.\d+\.\d+)"/i,
	},
	urls: ['https://dl.strem.io/shell-win/v{version}/Stremio+{version}.exe'],
});
