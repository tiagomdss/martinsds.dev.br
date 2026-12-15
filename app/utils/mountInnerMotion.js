/**
 * Track new sections after Nuxt route or catalogue filter changes.
 * Keep content visible when observers aren't available.
 * @param {HTMLElement} root
 */
export function mountInnerMotion(root) {
	if (!('IntersectionObserver' in window))
		return () => {}

	const seen = new WeakSet()
	const observer = new IntersectionObserver((entries) => {
		for (const entry of entries) {
			if (entry.isIntersecting) {
				entry.target.classList.add('visible')
				observer.unobserve(entry.target)
			}
		}
	}, { threshold: 0.08, rootMargin: '0px 0px 30px 0px' })
	function scan() {
		for (const element of root.querySelectorAll('.reveal')) {
			if (!seen.has(element)) {
				seen.add(element)
				observer.observe(element)
			}
		}
	}
	const changes = new MutationObserver(scan)
	scan()
	changes.observe(root, { childList: true, subtree: true })
	root.classList.add('js')
	return () => {
		changes.disconnect()
		observer.disconnect()
		root.classList.remove('js')
	}
}
