const FAQs = () => {
  return (
    <div className="accordion container" id="accordionPanelsStayOpenExample">
        <div className="accordion-item my-3 py-3">
            <h2 className="accordion-header">
            <button className="accordion-button fs-3 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseOne" aria-expanded="true" aria-controls="panelsStayOpen-collapseOne">
                What exactly do you mean by unlimited design?
            </button>
            </h2>
            <div id="panelsStayOpen-collapseOne" className="accordion-collapse collapse fs-5 py-3 px-3 show">
            <div className="accordion-body">
                Think of it as your personal design tap that never runs dry. Submit as many design requests as you need — we'll tackle them one by one until they're all perfect. No per-project fees, no hourly rates. Just endless creativity.
            </div>
            </div>
        </div>
        <div className="accordion-item my-3 py-3">
            <h2 className="accordion-header">
            <button className="accordion-button collapsed fs-3 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseTwo" aria-expanded="false" aria-controls="panelsStayOpen-collapseTwo">
                How do you handle project communication?
            </button>
            </h2>
            <div id="panelsStayOpen-collapseTwo" className="accordion-collapse collapse fs-5 py-3 px-3">
            <div className="accordion-body">
                We keep everything centralized in a shared board. You can add requests, comment, and prioritize in one place.
            </div>
            </div>
        </div>
        <div className="accordion-item my-3 py-3">
            <h2 className="accordion-header">
            <button className="accordion-button collapsed fs-3 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseThree" aria-expanded="false" aria-controls="panelsStayOpen-collapseThree">
                What's your refund policy?
            </button>
            </h2>
            <div id="panelsStayOpen-collapseThree" className="accordion-collapse collapse fs-5 py-3 px-3">
            <div className="accordion-body">
                Try it risk-free. If it's not a fit in the first 14 days, we'll refund your first month.
            </div>
            </div>
        </div>
        <div className="accordion-item my-3 py-3">
            <h2 className="accordion-header">
            <button className="accordion-button collapsed fs-3 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseFour" aria-expanded="false" aria-controls="panelsStayOpen-collapseFour">
                Do you handle copywriting too?
            </button>
            </h2>
            <div id="panelsStayOpen-collapseFour" className="accordion-collapse collapse fs-5 py-3 px-3">
            <div className="accordion-body">
                Yes. Provide a brief and tone; we'll draft and iterate alongside the design.
            </div>
            </div>
        </div>
        <div className="accordion-item my-3 py-3">
            <h2 className="accordion-header">
            <button className="accordion-button collapsed fs-3 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseFive" aria-expanded="false" aria-controls="panelsStayOpen-collapseFive">
                Is there a cap on requests?
            </button>
            </h2>
            <div id="panelsStayOpen-collapseFive" className="accordion-collapse collapse fs-5 py-3 px-3">
            <div className="accordion-body">
                No cap on the queue. We deliver sequentially with fast turnarounds.
            </div>
            </div>
        </div>
        <div className="accordion-item my-3 py-3">
            <h2 className="accordion-header">
            <button className="accordion-button collapsed fs-3 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseSix" aria-expanded="false" aria-controls="panelsStayOpen-collapseSix">
                What happens if I need to pause my subscription?
            </button>
            </h2>
            <div id="panelsStayOpen-collapseSix" className="accordion-collapse collapse fs-5 py-3 px-3">
            <div className="accordion-body">
                Pause anytime; remaining days are banked and resume when you're ready.
            </div>
            </div>
        </div>
        <div className="accordion-item my-3 py-3">
            <h2 className="accordion-header">
            <button className="accordion-button collapsed fs-3 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseSeven" aria-expanded="false" aria-controls="panelsStayOpen-collapseSeven">
                What kind of projects can I request?
            </button>
            </h2>
            <div id="panelsStayOpen-collapseSeven" className="accordion-collapse collapse fs-5 py-3 px-3">
            <div className="accordion-body">
                Web/UI, mobile, brand assets, marketing pages, slide decks, and more.
            </div>
            </div>
        </div>
    </div>
  )
}

export default FAQs
