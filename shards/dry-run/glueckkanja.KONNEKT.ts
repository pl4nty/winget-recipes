export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.konnekt.io/',
		regex: /-v-\d+c\d+a\d+>(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://trial.konnekt.io/releases/Konnekt-X86-{version}.0.Msi',
		'https://trial.konnekt.io/releases/Konnekt-X64-{version}.0.Msi',
		'https://trial.konnekt.io/releases/Konnekt-Arm64-{version}.0.Msi',
	],
});
