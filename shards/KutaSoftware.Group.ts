function infinite(page: string, name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.kutasoftware.com/trial/${page}.html`,
			regex: new RegExp(String.raw`\/trial\/win\/${name}-Trial-(\d+(?:\.\d+)+)-x64\.msi`, 'i'),
		},
		urls: [
			`https://cdn.kutasoftware.com/trial/win/${name}-Trial-{version}-x64.msi`,
			`https://cdn.kutasoftware.com/trial/win/${name}-Trial-{version}-ARM64.msi`,
		],
	});
}

export default {
	'KutaSoftware.InfiniteAlgebra1': infinite('ia1dl', 'IA1'),
	'KutaSoftware.InfiniteAlgebra2': infinite('ia2dl', 'IA2'),
	'KutaSoftware.InfiniteCalculus': infinite('icadl', 'ICA'),
	'KutaSoftware.InfiniteGeometry': infinite('igedl', 'IGE'),
	'KutaSoftware.InfiniteGrade6Math': infinite('ig6dl', 'IG6'),
	'KutaSoftware.InfinitePreAlgebra': infinite('ipadl', 'IPA'),
	'KutaSoftware.InfinitePrecalculus': infinite('ipcdl', 'IPC'),
};
