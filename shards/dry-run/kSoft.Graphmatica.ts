export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'http://www.graphmatica.com/home.html',
		regex: /Graphmatica(\d+)\.msi/i,
	},
	urls: [
		'http://www.graphmatica.com/Graphmatica{version}.msi',
		'http://www.graphmatica.com/dansk/Graphmatica{version}-dk.msi',
		'http://www.graphmatica.com/greek/Graphmatica{version}-gr.msi',
		'http://www.graphmatica.com/espanol/Graphmatica{version}-es.msi',
		'http://www.graphmatica.com/farsi/Graphmatica{version}-fa.msi',
		'http://www.graphmatica.com/francais/Graphmatica{version}-fr.msi',
		'http://www.graphmatica.com/italiano/Graphmatica{version}-it.msi',
		'http://www.graphmatica.com/polski/Graphmatica{version}-pl.msi',
		'http://www.graphmatica.com/pt-br/Graphmatica{version}-pt-BR.msi',
		'http://www.graphmatica.com/swedish/Graphmatica{version}-sv.msi',
	],
});
