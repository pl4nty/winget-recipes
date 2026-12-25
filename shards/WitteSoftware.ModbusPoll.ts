export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.modbustools.com/download.html',
		regex: /Modbus Poll version (?<version>\d+(?:\.\d+)+ Build \d+)/i,
	},
	version: '{version| Build |.}',
	urls: [
		'https://www.modbustools.com/download/ModbusPollSetup32Bit.exe',
		'https://www.modbustools.com/download/ModbusPollSetup64Bit.exe',
		'https://www.modbustools.com/download/ModbusPollSetupARM64.exe',
	],
});
