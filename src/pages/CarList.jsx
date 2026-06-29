import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Seo from '../components/common/Seo';
import Breadcrumb from '../components/common/Breadcrumb';
import CarFilter from '../components/car/CarFilter';
import CarGrid from '../components/car/CarGrid';
import { cars } from '../data/cars';

const CarList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [activeSort, setActiveSort] = useState('newest');

  useEffect(() => {
    const param = searchParams.get('category');
    if (param) setActiveCategory(param);
  }, [searchParams]);

  const handleCategoryChange = (value) => {
    setActiveCategory(value);
    setSearchParams(value === 'all' ? {} : { category: value });
  };

  const filteredCars = useMemo(() => {
    let result = activeCategory === 'all' ? [...cars] : cars.filter((car) => car.category === activeCategory);

    switch (activeSort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.id - a.id);
        break;
    }
    return result;
  }, [activeCategory, activeSort]);

  return (
    <>
      <Seo title="Danh sách xe điện" description="Khám phá toàn bộ dải sản phẩm xe điện VELTRA - SUV, Sedan, Hatchback và Mini." />
      <div className="container-page pt-8">
        <Breadcrumb items={[{ label: 'Xe điện' }]} />
      </div>

      <section className="container-page pb-20">
        <div className="mb-10">
          <p className="eyebrow mb-3">Dải sản phẩm</p>
          <h1 className="heading-lg">Toàn bộ mẫu xe điện VELTRA</h1>
        </div>

        <CarFilter
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
          activeSort={activeSort}
          onSortChange={setActiveSort}
          resultCount={filteredCars.length}
        />

        <CarGrid cars={filteredCars} />
      </section>
    </>
  );
};

export default CarList;
