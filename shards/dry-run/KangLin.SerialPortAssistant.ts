export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KangLin',
		repo: 'SerialPortAssistant',
		method: 'api-latest',
		assetRegex: /^(?:SerialPortAssistant_v\d+(?:[._]\d+)*_win32_msvc\d+(?:[._]\d+)*_qt\d+(?:[._]\d+)*_Setup\.exe|SerialPortAssistant_v\d+(?:[._]\d+)*_win64_msvc\d+(?:[._]\d+)*_qt\d+(?:[._]\d+)*_Setup\.exe|SerialPortAssistant_v\d+(?:[._]\d+)*_win64_msvc\d+(?:[._]\d+)*_arm64_qt\d+(?:[._]\d+)*_Setup\.exe)$/i,
	},
});
