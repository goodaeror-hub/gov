(function () {
  const regionData = {
    seoul: {
      name: '서울특별시',
      summary: '도심 저녁반과 주말 실습형을 함께 운영하는 중앙권역 모델입니다. 문서 요약, 회의 정리, 기획 초안 작성처럼 사무형 업무에 AI를 적용하는 흐름에 초점을 둡니다.',
      schedule: '중앙권역 집중형',
      format: '평일 저녁 + 주말 선택',
      center: '중앙권역 통합 운영센터',
      focus: '보고서 초안, 회의록 정리, 검색 보조',
      support: '사전진단, 실습 미션, 후속 멘토링 연결'
    },
    busan: {
      name: '부산광역시',
      summary: '서비스 현장과 사무업무를 함께 고려하는 해양권역형 운영입니다. 고객 응대 초안과 현장 기록 정리를 AI로 돕는 기초훈련 비중이 큽니다.',
      schedule: '권역별 순차 개설',
      format: '주말형 오프라인 연계',
      center: '동남권 거점 운영기관',
      focus: '응대 초안, 현장 메모 정리, 일정 관리',
      support: '입문설명회, 실습코칭, 과정 연계 안내'
    },
    daegu: {
      name: '대구광역시',
      summary: '제조·행정 실무에 익숙한 학습자를 위한 정리형 과정입니다. 복잡한 자료를 요약하고 체크리스트화하는 실습 비중을 높였습니다.',
      schedule: '상시 모집 공고형',
      format: '평일 단기 집중형',
      center: '영남권 AI기초훈련 센터',
      focus: '자료 요약, 체크리스트 생성, 보고 흐름 정리',
      support: '기초교안, 트랙배정, 수료 후 추천과정'
    },
    incheon: {
      name: '인천광역시',
      summary: '물류·서비스·사무 업무가 혼합된 환경을 고려해, 반복 문의 대응과 일정 정리 자동화를 중심으로 기초훈련을 운영합니다.',
      schedule: '권역 오리엔테이션 우선',
      format: '온라인 중심 + 실습데이',
      center: '서부권 지원 거점',
      focus: '문의 정리, 일정 요약, 자료분류 기초',
      support: '사전안내, 실습 세션, 후속 상담 매칭'
    },
    gwangju: {
      name: '광주광역시',
      summary: '입문자의 이해 부담을 낮추기 위해 설명형 콘텐츠를 강화한 권역입니다. AI의 기본 작동 방식과 안전한 활용 습관에 더 큰 비중을 둡니다.',
      schedule: '기초설명회 연계형',
      format: '온라인 설명 + 현장 실습',
      center: '호남권 공공디지털 교육거점',
      focus: '기초문해력, 결과검증, 문장 다듬기',
      support: '오리엔테이션, 실습자료, 피드백 세션'
    },
    daejeon: {
      name: '대전광역시',
      summary: '연구·행정 업무에 필요한 문서 구조화와 검색 보조 활용을 중심으로 설계된 균형형 트랙입니다.',
      schedule: '월별 회차 운영형',
      format: '평일 저녁반 중심',
      center: '중부권 통합 지원센터',
      focus: '정보검색 보조, 문서 구조화, 요약 훈련',
      support: '역량진단, 실습과제, 심화과정 추천'
    },
    ulsan: {
      name: '울산광역시',
      summary: '현장업무와 사무업무를 잇는 실습형 운영으로, 기록 정리와 반복 입력 보조 같은 기본 자동화 경험을 쌓도록 설계했습니다.',
      schedule: '권역 수요 기반 개설',
      format: '주중 압축형',
      center: '동남권 현장형 운영거점',
      focus: '기록 정리, 업무 분류, 반복업무 보조',
      support: '입문형 실습, 훈련 가이드, 후속 안내'
    },
    sejong: {
      name: '세종특별자치시',
      summary: '행정문서와 정책자료를 자주 다루는 학습자에게 맞춘 기초훈련 구조입니다. 긴 문서를 핵심만 남겨 읽는 연습에 강점이 있습니다.',
      schedule: '행정실무 연계형',
      format: '온라인 학습 + 집중 워크숍',
      center: '행정권역 지원센터',
      focus: '정책자료 요약, 문서 초안, 검토 루틴',
      support: '사전가이드, 실습리뷰, 후속 과정 연결'
    },
    gyeonggi: {
      name: '경기도',
      summary: '참여 인원이 많은 권역 특성을 반영해 기본 트랙을 표준화한 운영입니다. 초보자도 일정 선택이 쉽도록 회차를 세분화했습니다.',
      schedule: '다회차 순환 운영형',
      format: '평일형 · 주말형 병행',
      center: '수도권 광역 운영센터',
      focus: '입문 적응, 문서요약, 실무 프롬프트 기초',
      support: '권역 안내, 반복 실습, 과정 추천'
    },
    gangwon: {
      name: '강원특별자치도',
      summary: '접근성을 고려해 온라인 안내 비중을 높인 권역입니다. 복잡한 도구 설정 없이 바로 따라할 수 있는 예제로 구성했습니다.',
      schedule: '온라인 설명회 우선형',
      format: '원격 중심 + 권역 실습데이',
      center: '강원권 디지털 학습거점',
      focus: '초기 적응, 검색 활용, 요약 정리',
      support: '원격가이드, 실습자료, 상담 연계'
    },
    chungbuk: {
      name: '충청북도',
      summary: '업무 흐름을 간단히 정리하고 AI에 적합한 질문으로 바꾸는 과정에 집중하는 권역입니다. 입문자의 실수 패턴을 줄이는 데 초점을 둡니다.',
      schedule: '분기별 모집형',
      format: '혼합형 기초과정',
      center: '중부권 실습 지원허브',
      focus: '질문 구조화, 결과 검토, 반복 정리',
      support: '기초진단, 사례실습, 후속 정보제공'
    },
    chungnam: {
      name: '충청남도',
      summary: '지역별 학습 편차를 고려해 설명형 콘텐츠와 실습형 콘텐츠를 균형 있게 배치한 과정입니다. 생활업무와 행정업무 예시를 함께 다룹니다.',
      schedule: '권역 순환 모집형',
      format: '온라인 중심 + 소규모 워크숍',
      center: '충청권 공동 운영센터',
      focus: '생활업무 자동화, 행정서류 정리, 기초활용',
      support: '오리엔테이션, 실습피드백, 멘토링 연계'
    },
    jeonbuk: {
      name: '전북특별자치도',
      summary: '공공서비스와 지역 현장업무에 적용하기 쉬운 입문형 과제 위주로 운영합니다. 보고와 전달 문장을 정리하는 실습이 많습니다.',
      schedule: '권역 안내 후 회차 배정',
      format: '단기 집중 실습형',
      center: '전북권 거점 교육기관',
      focus: '문장 다듬기, 보고정리, 실무 요약',
      support: '실습자료, 코치 피드백, 수료 안내'
    },
    jeonnam: {
      name: '전라남도',
      summary: '초보자 친화형 운영을 위해 설명과 실습의 속도를 천천히 맞춘 권역입니다. 업무 정리 습관을 먼저 만들고 AI 활용을 얹는 흐름으로 진행합니다.',
      schedule: '기초안내 선행형',
      format: '주말형 중심',
      center: '호남권 기초훈련 지원센터',
      focus: '업무정리, 요약습관, 단계별 활용 연습',
      support: '입문설명, 실습보조, 후속추천'
    },
    gyeongbuk: {
      name: '경상북도',
      summary: '다양한 산업군 초입 학습자를 고려해, 자료 이해와 문서 초안 정리 같은 범용 기능을 중심으로 편성했습니다.',
      schedule: '권역별 공고 확인형',
      format: '온라인 학습 + 분산형 실습',
      center: '경북권 AI역량 거점',
      focus: '문서 초안, 자료 정리, 기본 질문 작성',
      support: '기초과제, 피드백, 심화 안내'
    },
    gyeongnam: {
      name: '경상남도',
      summary: '실무 적용 체감도를 높이기 위해 현장에서 자주 반복되는 기록·전달·정리 업무를 중심으로 훈련을 설계했습니다.',
      schedule: '수요 대응형 개설',
      format: '혼합형 주간 과정',
      center: '경남권 실무적용 센터',
      focus: '기록 정리, 전달문 작성, 반복업무 분해',
      support: '진단안내, 실습미션, 연계상담'
    },
    jeju: {
      name: '제주특별자치도',
      summary: '원격 참여 편의성을 높인 권역형 모델입니다. 관광·서비스·소상공인 실무에 맞는 간단한 AI 활용 예제를 중심으로 진행합니다.',
      schedule: '온라인 우선 운영형',
      format: '원격학습 중심',
      center: '제주권 디지털 기초훈련 허브',
      focus: '고객응대 초안, 일정 정리, 정보요약',
      support: '원격 가이드, 실습노트, 후속과정 추천'
    }
  };

  function setRegionDetail(region) {
    const data = regionData[region];
    const nameEl = document.querySelector('[data-region-detail="name"]');
    const summaryEl = document.querySelector('[data-region-detail="summary"]');
    const scheduleEl = document.querySelector('[data-region-detail="schedule"]');
    const formatEl = document.querySelector('[data-region-detail="format"]');
    const centerEl = document.querySelector('[data-region-detail="center"]');
    const focusEl = document.querySelector('[data-region-detail="focus"]');
    const supportEl = document.querySelector('[data-region-detail="support"]');

    if (!nameEl || !summaryEl || !scheduleEl || !formatEl || !centerEl || !focusEl || !supportEl) {
      return;
    }

    if (!data) {
      nameEl.textContent = '지역을 선택해주세요';
      summaryEl.textContent = '지도 또는 드롭다운에서 지자체를 선택하면 해당 권역의 AI기초훈련 운영 방향과 지원 포인트를 확인할 수 있습니다.';
      scheduleEl.textContent = '권역별 공고 기준 안내';
      formatEl.textContent = '온라인 + 실습 병행';
      centerEl.textContent = '지역 선택 후 권역 안내가 표시됩니다.';
      focusEl.textContent = 'AI 기초이해, 문서요약, 반복업무 정리';
      supportEl.textContent = '사전진단, 기초실습, 후속 멘토링';
      return;
    }

    nameEl.textContent = data.name;
    summaryEl.textContent = data.summary;
    scheduleEl.textContent = data.schedule;
    formatEl.textContent = data.format;
    centerEl.textContent = data.center;
    focusEl.textContent = data.focus;
    supportEl.textContent = data.support;
  }

  function initRegionSection(root) {
    const select = root.querySelector('#main_region_select_reg');
    const moveButton = root.querySelector('#potalSiteMove');
    const map = root.querySelector('#kr-map svg');
    const titles = Array.from(root.querySelectorAll('.region_title'));
    const detailAnchor = document.getElementById('region-detail-anchor');

    if (!select || !moveButton || !map) {
      return;
    }

    let slim = null;
    if (window.SlimSelect) {
      slim = new SlimSelect({
        select,
        settings: {
          showSearch: false,
          allowDeselect: false,
        },
      });
    }

    map.querySelectorAll('path[id]').forEach((path) => {
      if (!path.dataset.region) {
        path.dataset.region = path.id;
      }
      path.style.pointerEvents = 'auto';
    });

    const clearAll = () => {
      map.querySelectorAll('.highlight').forEach((el) => el.classList.remove('highlight'));
      titles.forEach((title) => title.classList.remove('active'));
    };

    const setActive = (region) => {
      clearAll();
      if (!region) {
        return;
      }

      titles.forEach((title) => {
        if (title.dataset.region === region) {
          title.classList.add('active');
        }
      });

      map.querySelectorAll('path[data-region="' + region + '"]').forEach((path) => {
        path.classList.add('highlight');
      });
    };

    const syncRegion = (region) => {
      if (!region) {
        setRegionDetail('');
        setActive('');
        return;
      }

      select.value = region;
      if (slim && typeof slim.setSelected === 'function') {
        slim.setSelected(region);
      }
      setActive(region);
      setRegionDetail(region);
    };

    titles.forEach((title) => {
      const region = title.dataset.region;

      title.addEventListener('mouseenter', () => setActive(region));
      title.addEventListener('mouseleave', () => setActive(select.value));
      title.addEventListener('focus', () => setActive(region));
      title.addEventListener('blur', () => setActive(select.value));
      title.addEventListener('click', (event) => {
        event.preventDefault();
        syncRegion(region);
      });
    });

    map.querySelectorAll('path[data-region]').forEach((path) => {
      const region = path.dataset.region;

      path.addEventListener('mouseenter', () => setActive(region));
      path.addEventListener('mouseleave', () => setActive(select.value));
      path.addEventListener('click', () => syncRegion(region));
    });

    select.addEventListener('change', () => {
      setActive(select.value);
      setRegionDetail(select.value);
    });

    moveButton.addEventListener('click', () => {
      const region = select.value;
      if (!region) {
        alert('지자체를 선택해주세요.');
        return false;
      }

      syncRegion(region);
      if (detailAnchor) {
        detailAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return true;
    });

    setActive(select.value);
    setRegionDetail(select.value);
  }

  document.addEventListener('DOMContentLoaded', function () {
    const root = document.querySelector('.mt_area');
    if (root) {
      initRegionSection(root);
    } else {
      setRegionDetail('');
    }
  });
})();
