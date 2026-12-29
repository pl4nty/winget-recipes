function viflow(folder: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			`https://www.viflow.de/files/media/downloads/programme/viflow${folder}/viflow%20Suite%20x64.exe`,
			`https://www.viflow.de/files/media/downloads/programme/viflow${folder}/viflow%20Suite%20x86.exe`,
		],
		state: {
			source: 'response-header',
			url: `https://www.viflow.de/files/media/downloads/programme/viflow${folder}/viflow%20Suite%20x64.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'ViCon.viflow': viflow(''),
	'ViCon.viflow.8': viflow('-8'),
};
