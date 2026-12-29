function presenter(name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://presenter.software/download/',
			regex: new RegExp(
				String.raw`\/dl\/Presenter_${name}_Setup_(?<version>\d+(?:-\d+)+)\.exe`,
				'i',
			),
		},
		version: '{version|-|.}',
		urls: [`https://presenter.software/dl/Presenter_${name}_Setup_{version}.exe`],
		releaseNotes: {
			releaseNotesUrl: 'https://presenter.software/download/',
		},
	});
}

export default {
	'KirraEnterprises.Presenter.Express': presenter('Express'),
	'KirraEnterprises.Presenter.Personal': presenter('Personal'),
	'KirraEnterprises.Presenter.Premium': presenter('Premium'),
	'KirraEnterprises.Presenter.Standard': presenter('Standard'),
};
