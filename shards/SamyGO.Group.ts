function samyGO(regex: RegExp, file: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'http://download.samygo.tv/PC%20Applications/',
			regex,
		},
		urls: [`http://download.samygo.tv/PC%20Applications/${file}%20(v{version}).zip`],
	});
}

export default {
	'SamyGO.RemoteLANControl': samyGO(
		/href="Remote%20LAN%20Control%20\(v(\d+(?:\.\d+)+)\)\.zip"/i,
		'Remote%20LAN%20Control',
	),
	'SamyGO.SammyWidgets': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'http://download.samygo.tv/PC%20Applications/',
			regex: /href="SammyWidgets_v(\d+(?:\.\d+)+)\.zip"/i,
		},
		urls: ['http://download.samygo.tv/PC%20Applications/SammyWidgets_v{version}.zip'],
	}),
	'SamyGO.ShellEnable': samyGO(
		/href="Shell%20Enabler%20\(v(\d+(?:\.\d+)+)\)\.zip"/i,
		'Shell%20Enabler',
	),
	'SamyGO.SignalChecker': samyGO(
		/href="Signal%20checker%20for%20DVB-T%20\(v(\d+(?:\.\d+)+)\)\.zip"/i,
		'Signal%20checker%20for%20DVB-T',
	),
};
