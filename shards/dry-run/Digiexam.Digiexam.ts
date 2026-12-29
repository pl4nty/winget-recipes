export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://www.digiexam.com/hubfs/client/Digiexam_Win_x86_64.exe',
		'https://www.digiexam.com/hubfs/client/managed/Digiexam_Managed_Win_x86_64.msi',
	],
});
