export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://downloads.airtame.com/app/latest/win/latest.yml',
	},
	urls: [
		'https://downloads.airtame.com/app/latest/win/Airtame-{version}-setup.exe',
		'https://downloads.airtame.com/app/latest/win/Airtame-{version}-setup.msi',
	],
});
