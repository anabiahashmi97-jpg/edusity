import React from 'react'
import './testimonials.css'
import nextIcon from '../../assets/next-icon.png'
import backIcon from '../../assets/back-icon.png'
import uesr_1 from '../../assets/user-1.png'
import uesr_2 from '../../assets/user-2.png'
import uesr_3 from '../../assets/user-3.png'
import uesr_4 from '../../assets/user-4.png'

const Testimonials = () => {
    const [page, setPage] = React.useState(0)
    const [isMobile, setIsMobile] = React.useState(() =>
        window.matchMedia('(max-width: 600px)').matches
    )
    const pageCount = isMobile ? 4 : 2

    React.useEffect(() => {
        const mediaQuery = window.matchMedia('(max-width: 600px)')
        const updateViewport = () => {
            setIsMobile(mediaQuery.matches)
            setPage(0)
        }

        mediaQuery.addEventListener('change', updateViewport)
        return () => mediaQuery.removeEventListener('change', updateViewport)
    }, [])

    const slideForward = () => {
        setPage((current) => (current + 1) % pageCount)
    }

    const slideBackward = () => {
        setPage((current) => (current - 1 + pageCount) % pageCount)
    }

    return (
        <div className="testimonials">
            <img src={nextIcon} alt="Next testimonials" className="next-btn" onClick={slideForward} />
            <img src={backIcon} alt="Previous testimonials" className="back-btn" onClick={slideBackward} />
            <div className="slider">
                <ul
                    className={isMobile ? 'single-slide' : ''}
                    style={{ transform: `translateX(-${(page / pageCount) * 100}%)` }}
                >
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={uesr_1} alt="" />
                                <div>
                                    <h3>Wiliam Jackson</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={uesr_2} alt="" />
                                <div>
                                    <h3>Wiliam Jackson</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={uesr_3} alt="" />
                                <div>
                                    <h3>Emily Williams</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={uesr_4} alt="" />
                                <div>
                                    <h3>Emily Williams</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Testimonials