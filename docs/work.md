---
description: Selected open-source projects, conference talks and workshops by Álvaro Santos Andrés.
layout: wide
hide:
  - navigation
  - toc
---

<div class="work-page">

  <header class="page-header">
    <div class="wrap">
      <p class="label">Work &amp; Talks</p>
      <h1 class="page-title">Selected work, talks and workshops.</h1>
      <p class="page-lead">Projects and workshops where architecture meets practice, and titles I take on the road. Most of it is open source and free to use.</p>
      <div class="work-pipeline" aria-hidden="true">
        <div class="work-pipeline-top"><span>Pipeline / data → AI → share</span><span>Stepped connectors only</span></div>
        <svg class="m-pipeline-svg" viewBox="0 0 720 144" focusable="false" role="img" aria-label="Decorative pipeline from DataHub.local through Spotify, Spark, Crossplane and talks">
                          <g class="m-pipe-grid">
                            <line x1="0" y1="24" x2="720" y2="24"></line>
                            <line x1="0" y1="48" x2="720" y2="48"></line>
                            <line x1="0" y1="72" x2="720" y2="72"></line>
                            <line x1="0" y1="96" x2="720" y2="96"></line>
                            <line x1="0" y1="120" x2="720" y2="120"></line>
                            <line x1="90" y1="0" x2="90" y2="144"></line>
                            <line x1="180" y1="0" x2="180" y2="144"></line>
                            <line x1="270" y1="0" x2="270" y2="144"></line>
                            <line x1="360" y1="0" x2="360" y2="144"></line>
                            <line x1="450" y1="0" x2="450" y2="144"></line>
                            <line x1="540" y1="0" x2="540" y2="144"></line>
                            <line x1="630" y1="0" x2="630" y2="144"></line>
                          </g>
                          <path class="m-pipe-conn" d="M 20 96 H 108 V 64 H 232 V 88 H 356 V 48 H 480 V 76 H 604 V 52 H 700"></path>
                          <path class="m-pipe-conn" d="M 232 88 V 120 H 416 V 104 H 520"></path>
                          <path class="m-pipe-conn" d="M 356 48 V 24 H 540 V 52 H 604"></path>
                          <path class="m-pipe-packets m-pipe-packets--main" pathLength="100" d="M 20 96 H 108 V 64 H 232 V 88 H 356 V 48 H 480 V 76 H 604 V 52 H 700"></path>
                          <path class="m-pipe-packets m-pipe-packets--alt" pathLength="100" d="M 232 88 V 120 H 416 V 104 H 520"></path>
                          <path class="m-pipe-packets m-pipe-packets--top" pathLength="100" d="M 356 48 V 24 H 540 V 52 H 604"></path>
                          <g class="m-pipe-nodes">
                            <rect class="m-pipe-node" x="103" y="59" width="10" height="10"></rect>
                            <rect class="m-pipe-node m-pipe-node--hollow" x="227" y="83" width="10" height="10"></rect>
                            <rect class="m-pipe-node" x="351" y="43" width="10" height="10"></rect>
                            <rect class="m-pipe-node m-pipe-node--hollow" x="475" y="71" width="10" height="10"></rect>
                            <rect class="m-pipe-node" x="599" y="47" width="10" height="10"></rect>
                            <rect class="m-pipe-node m-pipe-node--hollow" x="411" y="99" width="10" height="10"></rect>
                            <rect class="m-pipe-node m-pipe-node--hollow" x="535" y="19" width="10" height="10"></rect>
                          </g>
                          <g class="m-pipe-labels">
                            <text x="108" y="90">DATAHUB</text>
                            <text x="232" y="114">SPOTIFY</text>
                            <text x="356" y="72">SPARK</text>
                            <text x="480" y="102">CROSSPLANE</text>
                            <text x="604" y="76">TALKS</text>
                            <text x="416" y="136">OPEN SOURCE</text>
                            <text x="540" y="17">WRITING</text>
                          </g>
                        </svg>
      </div>
    </div>
  </header>

  <section class="band" aria-labelledby="projects-title">
    <div class="wrap">
      <div class="section-head section-head--split">
        <div>
          <p class="label">Open source</p>
          <h2 id="projects-title">Projects &amp; labs</h2>
          <p class="deck">Things I build to test an idea, learn a tool, or answer an infrastructure question by running it.</p>
        </div>
        <a class="text-link" href="https://github.com/alvsanand">GitHub profile <span aria-hidden="true">↗</span></a>
      </div>

      <article class="feature-panel feature-panel--wide" data-reveal>
        <p class="label label--feature">Featured project</p>
        <h3><a href="https://datahub-local.alvsanand.com/">DataHub.local</a></h3>
        <p>A private cloud and data platform built from scratch on Kubernetes: a production-grade lakehouse, autonomous agents and full observability, assembled from open source and operated from Git in a home rack.</p>
        <div class="chip-row">
          <span class="chip chip--feature">Homelab</span>
          <span class="chip chip--feature">Data platform</span>
          <span class="chip chip--feature">Kubernetes</span>
          <span class="chip chip--feature">GitOps</span>
        </div>
        <a class="text-link text-link--feature" href="https://datahub-local.alvsanand.com/">Explore DataHub.local <span aria-hidden="true">↗</span></a>
      </article>

      <ul class="project-ledger" data-reveal-group>
        <li class="project-item" data-reveal>
          <div class="project-item__head">
            <h3><a href="https://github.com/alvsanand/spotify-downloader">spotify-downloader</a></h3>
            <span class="chip">Python</span>
          </div>
          <p>Download Spotify playlists with album art and meta-tags.</p>
          <a class="text-link" href="https://github.com/alvsanand/spotify-downloader">Open project <span aria-hidden="true">↗</span></a>
        </li>
        <li class="project-item" data-reveal>
          <div class="project-item__head">
            <h3><a href="https://github.com/alvsanand/spark_recommender">spark_recommender</a></h3>
            <span class="chip">Scala</span>
          </div>
          <p>Spark Recommender example built with Apache Spark.</p>
          <a class="text-link" href="https://github.com/alvsanand/spark_recommender">Open project <span aria-hidden="true">↗</span></a>
        </li>
        <li class="project-item" data-reveal>
          <div class="project-item__head">
            <h3><a href="https://github.com/alvsanand/spark-generic-connector">spark-generic-connector</a></h3>
            <span class="chip">Scala</span>
          </div>
          <p>Generic Connector for Apache Spark.</p>
          <a class="text-link" href="https://github.com/alvsanand/spark-generic-connector">Open project <span aria-hidden="true">↗</span></a>
        </li>
        <li class="project-item" data-reveal>
          <div class="project-item__head">
            <h3><a href="https://github.com/alvsanand/rnotes">rnotes</a></h3>
            <span class="chip">Rust</span>
          </div>
          <p>Simple REST notes services written in Rust.</p>
          <a class="text-link" href="https://github.com/alvsanand/rnotes">Open project <span aria-hidden="true">↗</span></a>
        </li>
        <li class="project-item" data-reveal>
          <div class="project-item__head">
            <h3><a href="https://github.com/alvsanand/forticlient-vpn-docker">forticlient-vpn-docker</a></h3>
            <span class="chip">Shell</span>
          </div>
          <p>Docker image for FortiClient VPN.</p>
          <a class="text-link" href="https://github.com/alvsanand/forticlient-vpn-docker">Open project <span aria-hidden="true">↗</span></a>
        </li>
        <li class="project-item" data-reveal>
          <div class="project-item__head">
            <h3><a href="https://github.com/alvsanand/zabbix-example-environment">zabbix-example-environment</a></h3>
            <span class="chip">Vagrant</span>
          </div>
          <p>A Zabbix example environment using Vagrant.</p>
          <a class="text-link" href="https://github.com/alvsanand/zabbix-example-environment">Open project <span aria-hidden="true">↗</span></a>
        </li>
      </ul>
    </div>
  </section>

  <section class="band cv-band" id="talks" aria-labelledby="talks-title">
    <div class="wrap">
      <div class="section-head" data-reveal>
        <p class="label">Talks</p>
        <h2 id="talks-title">Talks &amp; conferences</h2>
        <p class="deck">From cloud migrations to streaming and data platforms, shared at conferences and community events.</p>
      </div>
      <ul class="work-talk-list" data-reveal-group>
        <li class="work-talk" data-reveal>
          <div class="work-talk__meta"><span class="chip">Cloud</span><time datetime="2023">2023</time></div>
          <h3><a href="https://www.youtube.com/watch?v=C3TOVasUfDo">From Farm to Cloud: Using DevOps to Optimise Agriculture Operations</a></h3>
          <a class="text-link" href="https://www.youtube.com/watch?v=C3TOVasUfDo">Watch <span aria-hidden="true">↗</span></a>
        </li>
        <li class="work-talk" data-reveal>
          <div class="work-talk__meta"><span class="chip">Kubernetes</span><time datetime="2022">2022</time></div>
          <h3><a href="https://devopsandclouddays.com">Let nothing escape you from Kubernetes</a></h3>
          <a class="text-link" href="https://devopsandclouddays.com">Event <span aria-hidden="true">↗</span></a>
        </li>
        <li class="work-talk" data-reveal>
          <div class="work-talk__meta"><span class="chip">Data platform</span><time datetime="2021">2021</time></div>
          <h3><a href="https://devopsandclouddays.com">Building a Datalake for everyone</a></h3>
          <a class="text-link" href="https://devopsandclouddays.com">Event <span aria-hidden="true">↗</span></a>
        </li>
        <li class="work-talk" data-reveal>
          <div class="work-talk__meta"><span class="chip">Cloud</span><time datetime="2020">2020</time></div>
          <h3><a href="https://web.archive.org/web/20261118204007/https://bluetab.net/">10 Tips to Fail at Cloud</a></h3>
          <a class="text-link" href="https://web.archive.org/web/20261118204007/https://bluetab.net/">Event <span aria-hidden="true">↗</span></a>
        </li>
        <li class="work-talk" data-reveal>
          <div class="work-talk__meta"><span class="chip">Cloud</span><time datetime="2020">2020</time></div>
          <h3><a href="https://web.archive.org/web/20261118204007/https://bluetab.net/">How to certificate in Cloud</a></h3>
          <a class="text-link" href="https://web.archive.org/web/20261118204007/https://bluetab.net/">Event <span aria-hidden="true">↗</span></a>
        </li>
        <li class="work-talk" data-reveal>
          <div class="work-talk__meta"><span class="chip">Streaming</span><time datetime="2019">2019</time></div>
          <h3><a href="https://feathercast.apache.org/2019/09/12/life-beyond-kafka-with-apache-pulsar-alvaro-santos-andres-javier-santos-andres/">Life beyond Kafka with Apache Pulsar</a></h3>
          <a class="text-link" href="https://feathercast.apache.org/2019/09/12/life-beyond-kafka-with-apache-pulsar-alvaro-santos-andres-javier-santos-andres/">Details <span aria-hidden="true">↗</span></a>
        </li>
        <li class="work-talk" data-reveal>
          <div class="work-talk__meta"><span class="chip">Recommenders</span><time datetime="2017">2017</time></div>
          <h3><a href="https://apachebigdata2017.sched.com/event/9zsO/creating-a-recommender-system-with-elasticsearch-apache-spark-alvaro-santos-andres-ericsson">Creating a Recommender System with ElasticSearch &amp; Apache Spark</a></h3>
          <a class="text-link" href="https://apachebigdata2017.sched.com/event/9zsO/creating-a-recommender-system-with-elasticsearch-apache-spark-alvaro-santos-andres-ericsson">Event <span aria-hidden="true">↗</span></a>
        </li>
        <li class="work-talk" data-reveal>
          <div class="work-talk__meta"><span class="chip">Data platform</span><time datetime="2016">2016</time></div>
          <h3><a href="https://www.mongodb.com/blog/post/mongodb-and-stratio-building-an-operational-data-lake-for-one-of-spains-largest-insurance-companies">Building an Operational Data Lake</a></h3>
          <a class="text-link" href="https://www.mongodb.com/blog/post/mongodb-and-stratio-building-an-operational-data-lake-for-one-of-spains-largest-insurance-companies">Details <span aria-hidden="true">↗</span></a>
        </li>
      </ul>
    </div>
  </section>

  <section class="band" aria-labelledby="workshops-title">
    <div class="wrap">
      <div class="section-head" data-reveal>
        <p class="label">Workshops &amp; writing</p>
        <h2 id="workshops-title">Hands-on and in print</h2>
        <p class="deck">Open workshops for practicing cloud-native tools, plus articles written for other publications.</p>
      </div>
      <div class="work-two-col" data-reveal-group>
        <div data-reveal>
          <h3 class="subhead">Online workshops</h3>
          <ul class="link-ledger">
            <li><a href="https://alvsanand.github.io/apify-your-infra-with-crossplane/"><strong>APIfy your infra with Crossplane</strong></a><span>Turn Kubernetes into a control plane for cloud infrastructure.</span></li>
            <li><a href="https://alvsanand.github.io/distributed-tracing-workshop/"><strong>Distributed Tracing</strong></a><span>Follow a request across services and understand the trace.</span></li>
            <li><a href="https://alvsanand.github.io/istio-workshop/"><strong>Istio Tracing workshop</strong></a><span>Service mesh tracing with Istio.</span></li>
            <li><a href="https://github.com/alvsanand/litmus-chaos-demo"><strong>Chaos Engineering with Litmus</strong></a><span>Experiment with controlled failures on Kubernetes.</span></li>
          </ul>
        </div>
        <div data-reveal>
          <h3 class="subhead">Published elsewhere</h3>
          <ul class="link-ledger">
            <li><a href="https://web.archive.org/web/20230620220956/https://santandergto.com/en/from-git-to-kubernetes-in-10-minutes-with-argocd/"><strong>From GIT to Kubernetes in 10 minutes with ArgoCD</strong></a></li>
            <li><a href="https://web.archive.org/web/20260418013949/https://www.bluetab.net/en/5-common-errors-in-redshift/"><strong>5 common errors in Redshift</strong></a></li>
            <li><a href="https://dzone.com/articles/life-beyond-kafka-with-apache-pulsar"><strong>Life beyond Kafka with Apache Pulsar</strong></a></li>
            <li><a href="https://beta.bluetab.net/2020/07/bluetab-2/"><strong>Basic AWS Glue concepts</strong></a></li>
            <li><a href="https://web.archive.org/web/20230608074541/https://blog.stratio.com/creating-a-recommender-system-part-i/"><strong>Creating a Recommender System (Part I)</strong></a></li>
            <li><a href="https://web.archive.org/web/20230608090335/https://blog.stratio.com/creating-recommender-system-part-two/"><strong>Creating a Recommender System (Part II)</strong></a></li>
            <li><a href="/blog/"><strong>All posts</strong></a></li>
          </ul>
        </div>
      </div>
    </div>
  </section>

</div>
