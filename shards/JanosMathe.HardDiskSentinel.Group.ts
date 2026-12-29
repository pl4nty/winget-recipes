function hardDiskSentinel(regex: RegExp, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.hdsentinel.com/download.php',
			regex,
		},
		urls: [`https://www.harddisksentinel.com/hdsentinel_${file}setup.zip`],
		releaseNotes: {
			releaseNotesUrl: 'https://www.hdsentinel.com/revision.php',
		},
		replace: true,
	});
}

export default {
	'JanosMathe.HardDiskSentinel.Professional': hardDiskSentinel(
		/Hard Disk Sentinel Professional<\/a> Setup <b>v(\d+\.\d+)<\/b>/i,
		'pro_',
	),
	'JanosMathe.HardDiskSentinel.Standard': hardDiskSentinel(
		/Hard Disk Sentinel<\/a> \(standard\) <b>v(\d+\.\d+)<\/b>/i,
		'',
	),
};
