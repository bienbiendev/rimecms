<script lang="ts">
	import { PlugZapIcon } from '@lucide/svelte';
	import { Button } from 'rimecms/panel';
	import { toast } from 'svelte-sonner';

	const ping = async () => {
		const res = await fetch('/api/consumer-plugin/ping');
		if (res.ok) {
			const body = await res.json();
			toast.success(`consumer-plugin: ${body.message}`);
		} else {
			toast.error('consumer-plugin: ping failed');
		}
	};
</script>

<Button variant="ghost" size="icon" icon={PlugZapIcon} onclick={ping}></Button>
