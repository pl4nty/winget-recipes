export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://dl.pctweaker.app/redaxa/latest.json',
	},
	urls: [
		'https://dl.pctweaker.app/redaxa/v{version}/Redaxa_{version}_x64-setup.exe',
		'https://dl.pctweaker.app/redaxa/v{version}/Redaxa_{version}_x64_en-US.msi',
	],
});
