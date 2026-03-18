import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import image1 from '../../public/img/news/1.webp';
import image2 from '../../public/img/news/2.webp';
import image3 from '../../public/img/news/3.webp';


const PreSection = () => {
    return (
        <div className="container">
            <div className="row align-items-center">
                <div className="col-lg-6 offset-lg-3 text-center">
                    <div className="subtitle wow fadeInUp mb-3" data-aos="fade-up">Event Details</div>
                    <h2 className="wow fadeInUp" data-wow-delay=".2s" data-aos="fade-up">Event Name</h2>
                    <div className="spacer-20"></div>
                </div>
            </div>

            <div>
                <h4>Event Details:</h4>
                <ul>
                    <li>
                        Harmony Day is a vibrant celebration of cultural diversity and unity. The event kicked off with a colorful parade, where participants proudly showcased traditional attire from around the world. Stalls lined the venue, offering a delightful array of global cuisines, from spicy curries to sweet pastries.
                        The stage was alive with performances—traditional dances, live music, and storytelling sessions that brought people together. A highlight of the day was the "Unity Mural," where attendees painted handprints on a large canvas as a symbol of togetherness.
                    </li>
                </ul>
                <p></p>
            </div>

            <div>
                <h4>Event Rouls:</h4>
                <dl>
                    <dt>Registration:</dt>
                    <dd>
                        <ul>
                            <li>All participants must register online or on-site before the event begins.</li>
                            <li>Provide valid identification during registration.
                            </li>
                        </ul>
                    </dd>
                </dl>
                <dl>
                    <dt>Registration:</dt>
                    <dd>
                        <ul>
                            <li>All participants must register online or on-site before the event begins.</li>
                            <li>Provide valid identification during registration.
                            </li>
                        </ul>
                    </dd>
                </dl>
                <dl>
                    <dt>Attendance:</dt>
                    <dd>
                        <ul>
                            <li>All participants must register online or on-site before the event begins.</li>
                            <li>Provide valid identification during registration.
                            </li>
                        </ul>
                    </dd>
                </dl>
                <dl>
                    <dt>Dress Code:</dt>
                    <dd>
                        <ul>
                            <li>All participants must register online or on-site before the event begins.</li>
                            <li>Provide valid identification during registration.
                            </li>
                        </ul>
                    </dd>
                </dl>
            </div>
            {/* <button type="button" class="btn btn-success">Rs 200/-</button> */}
            <div className='d-flex justify-content-between' >
                <div className="menu_side_area">
                    <div className='d-flex flex-column justify-content-between align-items-center' style={{ backgroundColor: '', height: "fit-content" }}>
                        <p>Registration Fee: </p>
                        <Link href="#" className="btn-line" id="btn-line">&nbsp;Rs 200/-</Link>
                    </div>
                </div>
                <div style={{alignSelf: 'center'}}>
                    <Link className="btn-main mb10" href="#">Register Now</Link>
                </div>
            </div>


        </div>
    );
}

export default PreSection;