export default {
	'ArduinoSA.IDE.rc': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'arduino',
			repo: 'arduino-ide',
			method: 'api-list',
			kind: 'all',
			tagRegex: /^(?=\d+\.\d+\.\d+-rc\d)/,
			perPage: 100,
		},
		urls: ['https://downloads.arduino.cc/arduino-ide/arduino-ide_{version}_Windows_64bit.exe'],
	}),
	'ArduinoSA.IDE.stable': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'arduino',
			repo: 'arduino-ide',
		},
		urls: [
			'https://github.com/arduino/arduino-ide/releases/download/{version}/arduino-ide_{version}_Windows_64bit.zip',
			'https://github.com/arduino/arduino-ide/releases/download/{version}/arduino-ide_{version}_Windows_64bit.exe',
			'https://github.com/arduino/arduino-ide/releases/download/{version}/arduino-ide_{version}_Windows_64bit.msi',
		],
	}),
};
