import Link from "next/link";

const Volunteer = () => {
    return (
        <section className="py-28 bg-volunteer-bg bg-no-repeat bg-cover">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">
                <div className="text-center">
                    <h2 className="text-30 font-medium text-white mb-6">
                        Unisciti alla nostra famiglia
                    </h2>
                    <p className="text-16 text-white lg:max-w-60% mx-auto mb-6">
                        Se desideri contribuire con il tuo tempo e la tua gentilezza alla vita quotidiana dei nostri ospiti, contattaci. Ogni gesto di calore umano fa la differenza.
                    </p>
                    <div className="flex justify-center ">
                        <Link href="#Contatti" className="text-white bg-linear-to-r from-error to-warning px-7 py-5 hover:from-transparent hover:to-transparent border border-transparent hover:border-error hover:text-error rounded-sm">
                            Contattaci
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Volunteer;