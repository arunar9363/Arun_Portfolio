const accessKey = "c914087f-8d40-4075-9c03-7962908ae282";

export default function ContactForm({ children, className }) {
    return (
        <form action="https://api.web3forms.com/submit" method="POST" className={className}>
            <input type="hidden" name="access_key" value={accessKey} />
            {children}
        </form>
    );
}
