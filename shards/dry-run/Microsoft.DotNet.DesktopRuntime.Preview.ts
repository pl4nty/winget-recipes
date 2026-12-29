export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://download.microsoft.com/download/e024e953-590a-42f7-9f9b-184728128d9f/361e34c1-7614-4223-87ce-7eafaf3040ca/windowsdesktop-runtime-11.0.0-rc.3.26522.148-win-arm64.exe',
		'https://download.microsoft.com/download/e024e953-590a-42f7-9f9b-184728128d9f/7b95f563-3e17-49d4-a19c-3e2ff18329b8/windowsdesktop-runtime-11.0.0-rc.3.26522.148-win-x64.exe',
		'https://download.microsoft.com/download/e024e953-590a-42f7-9f9b-184728128d9f/fa8f34a3-81ff-4411-87f3-6c0eaf4560b1/windowsdesktop-runtime-11.0.0-rc.3.26522.148-win-x86.exe',
	],
});
