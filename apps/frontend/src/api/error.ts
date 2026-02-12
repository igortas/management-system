export function getErrorMessage(e: unknown, fallback: string): string {
	const err = e as Record<string, any>;
	return err?.data?.message ?? err?.message ?? fallback;
}
