import { GENERAL_INFO } from '@/lib/data';

const Footer = () => {
    return (
        <footer className="text-center pb-8" id="contact">
            <div className="container">
                <p className="text-lg text-muted-foreground">Have an exciting opportunity or software project?</p>
                <a
                    href={`mailto:${GENERAL_INFO.email}`}
                    className="text-3xl sm:text-4xl font-anton inline-block mt-4 mb-8 hover:underline text-primary"
                >
                    {GENERAL_INFO.email}
                </a>

                <div>
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()}{' '}
                        <a
                            href={GENERAL_INFO.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-foreground hover:underline"
                        >
                            S Mohammed Shameem
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
