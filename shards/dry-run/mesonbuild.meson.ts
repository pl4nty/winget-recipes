export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mesonbuild',
		repo: 'meson',
	},
	urls: ['https://github.com/mesonbuild/meson/releases/download/{version}/meson-{version}-64.msi'],
});
