export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://dist.neo4j.org/neo4j-desktop-2/win/latest.yml',
	},
});
