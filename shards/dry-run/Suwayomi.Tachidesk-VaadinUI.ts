export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Suwayomi',
		repo: 'Suwayomi-VaadinUI',
	},
	urls: [
		'https://github.com/Suwayomi/Suwayomi-VaadinUI/releases/download/v{version}/Suwayomi.VaadinUI-{version}.msi',
	],
});
