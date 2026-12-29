function remoteDX(folder: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			`https://downloads.controlup.com/RemoteDX/${folder}/windows/curdx-windows-${folder}.msi`,
		],
		state: {
			source: 'response-header',
			url: `https://downloads.controlup.com/RemoteDX/${folder}/windows/curdx-windows-${folder}.msi`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'ControlUp.RemoteDX.Citrix': remoteDX('citrix'),
	'ControlUp.RemoteDX.Microsoft': remoteDX('microsoft'),
	'ControlUp.RemoteDX.Omnissa': remoteDX('vmware'),
};
