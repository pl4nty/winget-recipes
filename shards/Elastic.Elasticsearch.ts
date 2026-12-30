import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion('Elastic.Elasticsearch', (version) => [
		`https://artifacts.elastic.co/downloads/elasticsearch/elasticsearch-${version}.msi`,
	]),
	releaseNotes: {
		releaseNotesUrl:
			'https://www.elastic.co/guide/en/elasticsearch/reference/7.16/release-notes-{version}.html',
	},
};
