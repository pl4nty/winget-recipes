export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'newrelic',
		repo: 'infrastructure-agent',
	},
	urls: ['https://download.newrelic.com/infrastructure_agent/windows/newrelic-infra.{version}.msi'],
});
