export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://download.microsoft.com/download/9aa5eafc-67d7-468b-a750-843bc74ef024/3834787b-9675-4659-bd00-db26b2f6541f/windowsdesktop-runtime-9.0.22-win-arm64.exe',
		'https://download.microsoft.com/download/9aa5eafc-67d7-468b-a750-843bc74ef024/eda8ea34-3950-4f61-a7e7-692ae8f70b50/windowsdesktop-runtime-9.0.22-win-x64.exe',
		'https://download.microsoft.com/download/9aa5eafc-67d7-468b-a750-843bc74ef024/63552bca-af74-4c6d-b14d-6365bf3ebb27/windowsdesktop-runtime-9.0.22-win-x86.exe',
	],
});
