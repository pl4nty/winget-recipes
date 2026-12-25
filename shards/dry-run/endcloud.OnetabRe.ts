export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'endcloud',
		repo: 'onetab_restore_tauri',
	},
	urls: [
		'https://github.com/endcloud/onetab_restore_tauri/releases/download/v{version}/Onetab.Re_{version}_x64_en-US.msi',
	],
});
