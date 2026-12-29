function systweakSoftware(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://cdn.systweak.com/setups/baps/${file}_systweak-default.exe?of=${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://cdn.systweak.com/setups/baps/${file}_systweak-default.exe?of=${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'SystweakSoftware.AdvancedDiskRecovery': systweakSoftware('adrsetup'),
	'SystweakSoftware.AdvancedSystemOptimizer': systweakSoftware('aso3setup'),
	'SystweakSoftware.RegCleanPro': systweakSoftware('rcpg'),
};
