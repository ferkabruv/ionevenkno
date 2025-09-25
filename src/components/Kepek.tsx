import kep1 from '../assets/001.jpg';
import kep2 from '../assets/002.jfif';
import kep3 from '../assets/003.jpg';

export function KepMegjelenites() {
    return (
        <div className="col-sm-12 image-block mb-3">
            <div className="row">
                <div className="col-sm-4">
                    <img src={kep1} className="img-fluid w-100" />

                </div>
                <div className="col-sm-4">
                    <img src={kep2} className="img-fluid w-100" />

                </div>
                <div className="col-sm-4">
                    <img src={kep3} className="img-fluid w-100" />

                </div>
            </div>
        </div>
    );
}