
/* ===== Original script 1 main ===== */
const courses = [{"group":"UVA Darden Design Thinking","title":"Design Thinking: Insights to Inspiration","modules":["Insights into Design Thinking","Project Planning","What Is?","The Innovation Mindset","If Anything Were Possible"],"topics":[["Opportunity framing","Xác định cơ hội","Clarify the human-centered opportunity before proposing a solution.","Làm rõ cơ hội lấy con người làm trung tâm trước khi đề xuất giải pháp.","A team notices repeated frustration but has not yet agreed on the real problem.","Nhóm nhận thấy sự bất tiện lặp lại nhưng chưa thống nhất vấn đề thực sự."],["Wicked problems","Vấn đề phức hợp","Recognize problems with interconnected causes and no single obvious solution.","Nhận diện vấn đề có nguyên nhân liên kết và không có một lời giải hiển nhiên.","A service issue involves customers, staff, policy, and technology at once.","Một vấn đề dịch vụ liên quan đồng thời khách hàng, nhân viên, chính sách và công nghệ."],["Business case","Luận chứng kinh doanh","Connect a proposed project to value, benefits, costs, and organizational goals.","Liên kết dự án với giá trị, lợi ích, chi phí và mục tiêu tổ chức.","Sponsors need to understand why the project is worth pursuing.","Nhà tài trợ cần hiểu vì sao dự án đáng được triển khai."],["Project scope","Phạm vi dự án","Define boundaries, deliverables, and what is outside the project.","Xác định ranh giới, sản phẩm bàn giao và những gì nằm ngoài dự án.","The team needs to prevent an expanding wish list from derailing delivery.","Nhóm cần ngăn danh sách mong muốn mở rộng làm chệch hướng triển khai."],["Design brief","Bản mô tả thiết kế","Summarize the challenge, context, objectives, and constraints for the team.","Tóm tắt thách thức, bối cảnh, mục tiêu và giới hạn cho nhóm.","Researchers and designers need a shared statement of the challenge.","Nhà nghiên cứu và nhà thiết kế cần một mô tả thách thức thống nhất."],["Research plan","Kế hoạch nghiên cứu","Specify research questions, participants, methods, and logistics.","Nêu câu hỏi nghiên cứu, người tham gia, phương pháp và hậu cần.","A team must decide whom to learn from and how to gather evidence.","Nhóm cần quyết định học hỏi từ ai và thu thập bằng chứng bằng cách nào."],["Ethnographic research","Nghiên cứu dân tộc học","Observe people in context to understand behaviors, workarounds, and needs.","Quan sát con người trong bối cảnh thực tế để hiểu hành vi, cách ứng biến và nhu cầu.","A researcher watches how a person completes a task in their normal environment.","Nhà nghiên cứu quan sát cách một người thực hiện nhiệm vụ trong môi trường thường ngày."],["Empathy","Sự thấu cảm","Understand experiences from the user's perspective rather than assuming.","Hiểu trải nghiệm từ góc nhìn người dùng thay vì suy đoán.","The team listens without defending its existing solution.","Nhóm lắng nghe mà không cố bảo vệ giải pháp sẵn có."],["Insight","Thấu hiểu sâu sắc","Turn observations into a meaningful interpretation of an unmet need.","Chuyển quan sát thành diễn giải có ý nghĩa về nhu cầu chưa được đáp ứng.","Several observations reveal a deeper tension behind a stated request.","Nhiều quan sát cho thấy mâu thuẫn sâu xa đằng sau yêu cầu được nêu."],["Design criteria","Tiêu chí thiết kế","Translate insights into conditions a promising solution should satisfy.","Chuyển thấu hiểu thành các điều kiện mà giải pháp tiềm năng cần đáp ứng.","The team needs standards to judge alternative concepts consistently.","Nhóm cần tiêu chuẩn để đánh giá nhất quán các ý tưởng khác nhau."]]},{"group":"UVA Darden Design Thinking","title":"Design Thinking: Discovery Tools","modules":["Stakeholder Map","Job to be Done and Ethnographic Interviews","Journey Map","Personas","Value Chain Analysis"],"topics":[["Stakeholder mapping","Lập bản đồ bên liên quan","Identify people and groups that affect or are affected by a challenge.","Xác định cá nhân và nhóm có ảnh hưởng hoặc chịu ảnh hưởng từ thách thức.","A project must account for users, frontline staff, managers, and regulators.","Dự án cần tính đến người dùng, nhân viên tuyến đầu, quản lý và cơ quan quản lý."],["Stakeholder influence","Mức độ ảnh hưởng của bên liên quan","Compare stakeholders by their influence, interest, and relationship to the work.","So sánh bên liên quan theo mức ảnh hưởng, mối quan tâm và quan hệ với công việc.","The team decides whom to involve closely and whom to keep informed.","Nhóm quyết định ai cần tham gia sâu và ai cần được cập nhật."],["Jobs to Be Done","Công việc cần hoàn thành","Describe the progress a person is trying to make in a particular circumstance.","Mô tả tiến triển mà một người muốn đạt được trong hoàn cảnh cụ thể.","A commuter chooses a service to arrive reliably, not merely to own an app.","Người đi làm chọn dịch vụ để đến nơi đúng giờ, không đơn thuần để sở hữu ứng dụng."],["Ethnographic interviewing","Phỏng vấn dân tộc học","Use open questions and follow-up probes to uncover lived experience.","Dùng câu hỏi mở và câu hỏi đào sâu để khám phá trải nghiệm thực tế.","An interviewer asks for a recent example instead of asking what someone might do.","Người phỏng vấn yêu cầu ví dụ gần đây thay vì hỏi người đó có thể làm gì."],["Journey mapping","Lập bản đồ hành trình","Visualize stages, actions, touchpoints, emotions, and pain points over time.","Trực quan hóa các giai đoạn, hành động, điểm tiếp xúc, cảm xúc và điểm đau theo thời gian.","A team traces the complete experience from first awareness to follow-up.","Nhóm lần theo toàn bộ trải nghiệm từ nhận biết ban đầu đến chăm sóc sau đó."],["Pain points","Điểm đau","Locate moments of friction, delay, confusion, or unmet need in an experience.","Xác định thời điểm phát sinh trở ngại, chậm trễ, bối rối hoặc nhu cầu chưa đáp ứng.","Customers repeatedly abandon the same step in a service journey.","Khách hàng liên tục bỏ dở tại cùng một bước trong hành trình dịch vụ."],["Personas","Chân dung người dùng","Create evidence-based archetypes that represent meaningful user patterns.","Tạo mẫu chân dung dựa trên bằng chứng, đại diện cho các kiểu người dùng có ý nghĩa.","Research reveals distinct goals and behaviors among different user groups.","Nghiên cứu cho thấy mục tiêu và hành vi khác biệt giữa các nhóm người dùng."],["Behavioral dimensions","Chiều kích hành vi","Compare users using meaningful behaviors, needs, or attitudes rather than demographics alone.","So sánh người dùng bằng hành vi, nhu cầu hoặc thái độ có ý nghĩa thay vì chỉ dựa vào nhân khẩu học.","A team groups users by how they make decisions, not just by age.","Nhóm phân loại người dùng theo cách ra quyết định, không chỉ theo độ tuổi."],["Value chain analysis","Phân tích chuỗi giá trị","Examine activities and handoffs that create or reduce value across a system.","Xem xét hoạt động và điểm bàn giao tạo ra hoặc làm giảm giá trị trong hệ thống.","A team maps how information and work move between service providers.","Nhóm lập bản đồ cách thông tin và công việc luân chuyển giữa các đơn vị dịch vụ."],["Triangulation","Đối chiếu nhiều nguồn","Compare different sources or methods to strengthen an interpretation.","So sánh nhiều nguồn hoặc phương pháp để củng cố cách diễn giải.","Interview themes are checked against observations and operational data.","Chủ đề phỏng vấn được đối chiếu với quan sát và dữ liệu vận hành."]]},{"group":"UVA Darden Design Thinking","title":"Design Thinking: Ideas to Action","modules":["What If?","What Wows?","What Wows to What Works","What Works","What's Next?"],"topics":[["Brainstorming","Động não","Generate many possibilities before narrowing or evaluating them.","Tạo nhiều khả năng trước khi thu hẹp hoặc đánh giá.","A team temporarily suspends judgment to explore a wide range of ideas.","Nhóm tạm hoãn phán xét để khám phá nhiều ý tưởng."],["Concept development","Phát triển khái niệm","Combine and shape ideas into coherent solution concepts.","Kết hợp và định hình ý tưởng thành khái niệm giải pháp mạch lạc.","Several ideas are synthesized into one concept with a clear value proposition.","Nhiều ý tưởng được tổng hợp thành một khái niệm có giá trị đề xuất rõ ràng."],["Napkin pitch","Bản trình bày ý tưởng ngắn","Communicate a concept simply so others can understand and react to it.","Truyền đạt khái niệm ngắn gọn để người khác hiểu và phản hồi.","A team sketches the core idea and its value on a single page.","Nhóm phác thảo ý tưởng cốt lõi và giá trị trên một trang."],["Key assumptions","Giả định then chốt","Identify beliefs that must hold true for a concept to succeed.","Xác định niềm tin cần đúng để khái niệm có thể thành công.","The team lists what it is assuming about user adoption and feasibility.","Nhóm liệt kê giả định về mức độ chấp nhận của người dùng và tính khả thi."],["Hypothesis","Giả thuyết","State a testable prediction about an intervention and an expected outcome.","Nêu dự đoán có thể kiểm chứng về giải pháp và kết quả kỳ vọng.","A team predicts that a change will reduce waiting time for a defined group.","Nhóm dự đoán thay đổi sẽ giảm thời gian chờ cho một nhóm xác định."],["Experiment design","Thiết kế thử nghiệm","Choose a test that produces evidence about an important assumption.","Chọn phép thử tạo bằng chứng về một giả định quan trọng.","The team selects a low-cost test that can disprove its riskiest belief.","Nhóm chọn phép thử chi phí thấp có thể bác bỏ giả định rủi ro nhất."],["Prototyping","Tạo nguyên mẫu","Make an idea tangible enough to learn from user interaction.","Biến ý tưởng thành thứ hữu hình đủ để học hỏi qua tương tác của người dùng.","A rough storyboard helps people react to a proposed service.","Bảng phân cảnh thô giúp mọi người phản hồi dịch vụ được đề xuất."],["Co-creation","Đồng sáng tạo","Involve stakeholders in shaping and improving a concept together.","Mời các bên liên quan cùng định hình và cải thiện khái niệm.","Users arrange cards to show how they expect a service to work.","Người dùng sắp xếp thẻ để thể hiện cách họ mong dịch vụ vận hành."],["Learning launch","Thử nghiệm học hỏi","Run a bounded real-world experiment to learn before scaling.","Thực hiện thử nghiệm thực tế có giới hạn để học hỏi trước khi mở rộng.","A pilot tests a service with a small group and explicit learning goals.","Thử nghiệm thí điểm dịch vụ với nhóm nhỏ và mục tiêu học hỏi rõ ràng."],["Impact measurement","Đo lường tác động","Assess whether an intervention creates the intended outcomes and value.","Đánh giá giải pháp có tạo ra kết quả và giá trị dự kiến hay không.","The team compares observed outcomes with its success measures.","Nhóm so sánh kết quả quan sát được với thước đo thành công."]]},{"group":"UVA Darden Design Thinking","title":"Experiencing Design: Deepening Your Design Thinking Practice","modules":["The Innovator's Journey","Immersion","Sensemaking","Alignment","Emergence","Imagining","Learning in Action","Personal Development Plan"],"topics":[["Immersion","Đắm mình","Enter the user's context with curiosity and suspend premature judgment.","Bước vào bối cảnh người dùng với sự tò mò và tạm gác phán xét sớm.","A designer spends time where the experience naturally happens.","Nhà thiết kế dành thời gian tại nơi trải nghiệm diễn ra tự nhiên."],["Sensemaking","Tạo lập ý nghĩa","Interpret observations, surface patterns, and explore what they may mean.","Diễn giải quan sát, tìm mẫu hình và khám phá ý nghĩa của chúng.","A team clusters field notes to understand recurring tensions.","Nhóm gom nhóm ghi chép thực địa để hiểu các mâu thuẫn lặp lại."],["Alignment","Tạo sự đồng thuận","Build shared understanding of the challenge and direction among participants.","Xây dựng hiểu biết chung về thách thức và định hướng giữa các bên.","Stakeholders agree on the problem worth solving before selecting solutions.","Các bên thống nhất vấn đề đáng giải quyết trước khi chọn giải pháp."],["Emergence","Sự hình thành ý tưởng","Stay open to new possibilities as insights and patterns develop.","Cởi mở với khả năng mới khi thấu hiểu và mẫu hình dần hình thành.","Unexpected connections suggest a direction that was not obvious initially.","Những kết nối bất ngờ gợi ra hướng đi ban đầu chưa rõ ràng."],["Imagining","Tưởng tượng","Envision alternatives and possibilities beyond the current state.","Hình dung các lựa chọn và khả năng vượt ra ngoài hiện trạng.","A team explores several future experiences before committing to one.","Nhóm khám phá nhiều trải nghiệm tương lai trước khi chọn một."],["Learning in Action","Học hỏi qua hành động","Learn by trying, observing results, and adapting the next move.","Học bằng cách thử nghiệm, quan sát kết quả và điều chỉnh bước tiếp theo.","A small experiment informs the next iteration of a service.","Một thử nghiệm nhỏ cung cấp thông tin cho lần cải tiến dịch vụ tiếp theo."],["Cognitive bias","Thiên kiến nhận thức","Notice mental shortcuts that can distort how evidence is interpreted.","Nhận biết lối tắt tư duy có thể làm sai lệch cách diễn giải bằng chứng.","A team seeks disconfirming evidence instead of only confirming its belief.","Nhóm tìm bằng chứng phản bác thay vì chỉ xác nhận niềm tin sẵn có."],["Curiosity","Sự tò mò","Ask open questions and remain receptive to unfamiliar perspectives.","Đặt câu hỏi mở và tiếp nhận các góc nhìn chưa quen thuộc.","A facilitator explores why a behavior occurs before proposing a fix.","Điều phối viên tìm hiểu vì sao hành vi xảy ra trước khi đề xuất cách sửa."],["Growth mindset","Tư duy phát triển","Treat abilities and practices as improvable through effort and learning.","Xem năng lực và thực hành là điều có thể cải thiện qua nỗ lực và học hỏi.","A practitioner uses feedback to adjust their approach rather than defend it.","Người thực hành dùng phản hồi để điều chỉnh cách làm thay vì phòng thủ."],["Personal Development Plan","Kế hoạch phát triển cá nhân","Set intentional development goals and actions for improving design practice.","Đặt mục tiêu và hành động phát triển có chủ đích để cải thiện thực hành thiết kế.","A learner identifies a capability to strengthen and schedules concrete practice.","Người học xác định năng lực cần cải thiện và lên lịch thực hành cụ thể."]]},{"group":"Google Project Management","title":"Foundations of Project Management","modules":["Embarking on a career in project management","Becoming an effective project manager","The project management life cycle and methodologies","Organizational structure and culture"],"topics":[["Project","Dự án","A temporary endeavor undertaken to create a unique product, service, or result.","Nỗ lực có thời hạn nhằm tạo ra sản phẩm, dịch vụ hoặc kết quả độc nhất.","A team has a defined objective, start, finish, and deliverable.","Nhóm có mục tiêu, thời điểm bắt đầu, kết thúc và sản phẩm bàn giao rõ ràng."],["Project management","Quản lý dự án","Apply knowledge, skills, tools, and techniques to project activities to meet requirements.","Áp dụng kiến thức, kỹ năng, công cụ và kỹ thuật vào hoạt động dự án để đáp ứng yêu cầu.","A coordinator balances work, people, time, cost, and expectations.","Điều phối viên cân bằng công việc, con người, thời gian, chi phí và kỳ vọng."],["Project manager role","Vai trò quản lý dự án","Guide the team, coordinate work, manage constraints, and support delivery.","Dẫn dắt nhóm, điều phối công việc, quản lý ràng buộc và hỗ trợ bàn giao.","The project lead removes blockers and keeps stakeholders aligned.","Người quản lý gỡ trở ngại và giữ các bên liên quan thống nhất."],["Project life cycle","Vòng đời dự án","Organize work through phases such as initiation, planning, execution, and closing.","Tổ chức công việc qua các giai đoạn như khởi tạo, lập kế hoạch, thực thi và kết thúc.","A team confirms authorization before detailed planning begins.","Nhóm xác nhận việc phê duyệt trước khi bắt đầu lập kế hoạch chi tiết."],["Waterfall","Phương pháp thác nước","Use a largely sequential approach with defined phases and planned handoffs.","Dùng cách tiếp cận chủ yếu tuần tự với các giai đoạn và bàn giao xác định.","Requirements are stable and work can be planned in sequence.","Yêu cầu ổn định và công việc có thể được lập kế hoạch tuần tự."],["Agile","Phương pháp linh hoạt","Deliver value iteratively and adapt to feedback and changing needs.","Bàn giao giá trị theo từng vòng lặp và thích ứng với phản hồi, nhu cầu thay đổi.","The team releases small increments and adjusts priorities frequently.","Nhóm phát hành phần nhỏ và thường xuyên điều chỉnh ưu tiên."],["Organizational structure","Cơ cấu tổ chức","Describe how authority, roles, and reporting relationships are arranged.","Mô tả cách sắp xếp quyền hạn, vai trò và quan hệ báo cáo.","A project manager's authority differs in functional and matrix structures.","Quyền hạn của quản lý dự án khác nhau giữa cơ cấu chức năng và ma trận."],["Organizational culture","Văn hóa tổ chức","Shared values and norms influence how people collaborate and make decisions.","Giá trị và chuẩn mực chung ảnh hưởng cách mọi người hợp tác và ra quyết định.","Team members are encouraged to surface risks early in one workplace but not another.","Thành viên được khuyến khích nêu rủi ro sớm ở nơi làm việc này nhưng không phải nơi khác."],["Change management","Quản lý thay đổi","Help people and organizations transition from a current state to a desired state.","Hỗ trợ con người và tổ chức chuyển từ trạng thái hiện tại sang trạng thái mong muốn.","A new process requires communication, support, and adoption planning.","Quy trình mới cần truyền thông, hỗ trợ và kế hoạch tiếp nhận."],["Program management","Quản lý chương trình","Coordinate related projects to realize benefits that individual projects may not achieve alone.","Điều phối các dự án liên quan để đạt lợi ích mà từng dự án riêng lẻ khó đạt được.","Several connected projects contribute to one strategic outcome.","Nhiều dự án liên kết cùng đóng góp vào một kết quả chiến lược."]]},{"group":"Google Project Management","title":"Project Initiation: Starting a Successful Project","modules":["Fundamentals of project initiation","Defining project goals, scope, and success criteria","Working effectively with stakeholders","Utilizing resources and tools for project success"],"topics":[["Project initiation","Khởi tạo dự án","Establish why the project should exist and authorize work to begin.","Xác lập lý do dự án cần tồn tại và phê duyệt bắt đầu công việc.","Sponsors evaluate a proposal before detailed planning.","Nhà tài trợ đánh giá đề xuất trước khi lập kế hoạch chi tiết."],["Cost-benefit analysis","Phân tích chi phí - lợi ích","Compare expected benefits with costs to inform a decision.","So sánh lợi ích kỳ vọng với chi phí để hỗ trợ quyết định.","A sponsor weighs expected savings against implementation costs.","Nhà tài trợ cân nhắc khoản tiết kiệm dự kiến so với chi phí triển khai."],["SMART goals","Mục tiêu SMART","Make goals specific, measurable, achievable, relevant, and time-bound.","Làm mục tiêu cụ thể, đo lường được, khả thi, phù hợp và có thời hạn.","A vague ambition is rewritten with a measurable target and deadline.","Mong muốn chung chung được viết lại với chỉ tiêu đo lường và hạn chót."],["Project scope","Phạm vi dự án","Specify included work, deliverables, boundaries, and exclusions.","Nêu công việc bao gồm, sản phẩm bàn giao, ranh giới và phần loại trừ.","The team documents what the project will and will not deliver.","Nhóm ghi lại những gì dự án sẽ và sẽ không bàn giao."],["Scope creep","Mở rộng phạm vi ngoài kiểm soát","Uncontrolled additions to scope without corresponding review of impacts.","Bổ sung phạm vi thiếu kiểm soát mà không xem xét tương ứng các tác động.","New requests are added informally without adjusting time or budget.","Yêu cầu mới được thêm không chính thức mà không điều chỉnh thời gian hay ngân sách."],["Success criteria","Tiêu chí thành công","Define measurable conditions used to judge whether project outcomes meet expectations.","Xác định điều kiện đo lường để đánh giá kết quả dự án có đáp ứng kỳ vọng.","Stakeholders agree how success will be measured before delivery.","Các bên thống nhất cách đo thành công trước khi bàn giao."],["Stakeholder analysis","Phân tích bên liên quan","Identify stakeholders and assess their interests, influence, and impact.","Xác định bên liên quan và đánh giá mối quan tâm, ảnh hưởng và tác động.","The team maps who can affect or be affected by project decisions.","Nhóm lập bản đồ những ai có thể tác động hoặc chịu ảnh hưởng từ quyết định dự án."],["RACI chart","Ma trận RACI","Clarify who is Responsible, Accountable, Consulted, and Informed for work.","Làm rõ ai thực hiện, chịu trách nhiệm cuối cùng, được tham vấn và được thông báo.","A task has one clear accountable owner and defined contributors.","Một nhiệm vụ có một người chịu trách nhiệm cuối cùng rõ ràng và các bên đóng góp xác định."],["Project charter","Điều lệ dự án","Authorize the project and summarize purpose, objectives, scope, and key roles.","Phê duyệt dự án và tóm tắt mục đích, mục tiêu, phạm vi và vai trò chính.","A sponsor approves a concise document that aligns the project team.","Nhà tài trợ phê duyệt tài liệu ngắn gọn giúp thống nhất nhóm dự án."],["Project management tools","Công cụ quản lý dự án","Select tools that fit the team's workflow, reporting, and collaboration needs.","Chọn công cụ phù hợp quy trình, báo cáo và nhu cầu cộng tác của nhóm.","The team evaluates a tracker based on visibility, access, and ease of use.","Nhóm đánh giá công cụ theo khả năng hiển thị, truy cập và tính dễ dùng."]]},{"group":"Google Project Management","title":"Project Planning: Putting It All Together","modules":["Beginning the planning phase","Building a project plan","Managing budgeting and procurement","Managing risks effectively","Organizing communication and documentation"],"topics":[["Project plan","Kế hoạch dự án","Integrate scope, tasks, schedule, resources, risks, and communication into one guide.","Tích hợp phạm vi, nhiệm vụ, lịch trình, nguồn lực, rủi ro và truyền thông vào một hướng dẫn.","The team needs one coordinated reference for delivering the work.","Nhóm cần một tài liệu tham chiếu thống nhất để triển khai công việc."],["Work breakdown structure","Cấu trúc phân chia công việc","Decompose project deliverables into smaller, manageable components.","Phân rã sản phẩm bàn giao thành các thành phần nhỏ, có thể quản lý.","A large deliverable is broken into work packages.","Sản phẩm lớn được chia thành các gói công việc."],["Task dependencies","Sự phụ thuộc giữa nhiệm vụ","Identify relationships that determine the order or constraints of tasks.","Xác định quan hệ quyết định thứ tự hoặc ràng buộc giữa các nhiệm vụ.","A task cannot start until another task provides its required input.","Một nhiệm vụ không thể bắt đầu trước khi nhiệm vụ khác cung cấp đầu vào cần thiết."],["Critical path","Đường găng","The longest dependent path that determines the shortest possible project duration.","Chuỗi phụ thuộc dài nhất quyết định thời lượng dự án ngắn nhất có thể.","A delay on a critical-path task can delay the project finish date.","Chậm trễ ở nhiệm vụ đường găng có thể làm trễ ngày hoàn thành dự án."],["Milestone","Cột mốc","A significant checkpoint or event used to track progress.","Điểm kiểm tra hoặc sự kiện quan trọng dùng để theo dõi tiến độ.","The approval of a design marks a major point in the schedule.","Việc phê duyệt thiết kế đánh dấu một điểm quan trọng trong lịch trình."],["Risk management plan","Kế hoạch quản lý rủi ro","Document how risks will be identified, assessed, responded to, and monitored.","Ghi lại cách nhận diện, đánh giá, ứng phó và giám sát rủi ro.","The team agrees how to handle threats before they occur.","Nhóm thống nhất cách xử lý mối đe dọa trước khi chúng xảy ra."],["Risk response","Ứng phó rủi ro","Choose actions to avoid, mitigate, transfer, or accept a threat.","Chọn hành động né tránh, giảm thiểu, chuyển giao hoặc chấp nhận mối đe dọa.","A team reduces the likelihood or impact of a known threat.","Nhóm giảm khả năng xảy ra hoặc tác động của mối đe dọa đã biết."],["Budget estimation","Ước tính ngân sách","Forecast the costs of people, materials, services, and other resources.","Dự báo chi phí nhân sự, vật liệu, dịch vụ và nguồn lực khác.","The project lead estimates total costs before requesting approval.","Người quản lý ước tính tổng chi phí trước khi xin phê duyệt."],["Communication plan","Kế hoạch truyền thông","Define what information is shared, with whom, when, and through which channel.","Xác định thông tin nào được chia sẻ, với ai, khi nào và qua kênh nào.","Stakeholders receive updates at a cadence suited to their needs.","Các bên nhận cập nhật theo tần suất phù hợp nhu cầu."],["Procurement","Mua sắm","Acquire external goods or services needed to complete project work.","Thu mua hàng hóa hoặc dịch vụ bên ngoài cần thiết để hoàn thành công việc.","The team compares suppliers and manages purchasing requirements.","Nhóm so sánh nhà cung cấp và quản lý yêu cầu mua sắm."]]},{"group":"Google Project Management","title":"Project Execution: Running the Project","modules":["Introduction to project execution","Quality management and continuous improvement","Data-informed decision-making","Leadership and influencing skills","Effective project communication","Closing a project"],"topics":[["Project tracking","Theo dõi dự án","Monitor work, schedule, budget, and performance against the plan.","Giám sát công việc, lịch trình, ngân sách và hiệu suất so với kế hoạch.","A status report compares actual progress with planned progress.","Báo cáo trạng thái so sánh tiến độ thực tế với kế hoạch."],["Dependency management","Quản lý sự phụ thuộc","Coordinate connected tasks and communicate changes that affect other work.","Điều phối nhiệm vụ liên kết và thông báo thay đổi ảnh hưởng công việc khác.","A delayed supplier task is assessed for downstream impact.","Nhiệm vụ nhà cung cấp bị trễ được đánh giá về tác động dây chuyền."],["Escalation","Chuyển cấp xử lý","Bring an issue to the appropriate decision-maker when it exceeds authority or tolerance.","Chuyển vấn đề đến người có thẩm quyền khi vượt quá quyền hạn hoặc ngưỡng cho phép.","A blocker threatens a key date and needs sponsor intervention.","Trở ngại đe dọa mốc quan trọng và cần nhà tài trợ can thiệp."],["Quality standards","Tiêu chuẩn chất lượng","Specify the required level or characteristics of acceptable outputs.","Nêu mức độ hoặc đặc tính cần có của đầu ra đạt yêu cầu.","The team defines measurable acceptance requirements.","Nhóm xác định yêu cầu nghiệm thu có thể đo lường."],["Quality assurance","Đảm bảo chất lượng","Evaluate processes to provide confidence that quality requirements will be met.","Đánh giá quy trình để đảm bảo yêu cầu chất lượng sẽ được đáp ứng.","A team reviews whether its process consistently prevents defects.","Nhóm xem xét liệu quy trình có ngăn ngừa lỗi một cách nhất quán."],["Quality control","Kiểm soát chất lượng","Inspect outputs and identify defects or deviations from requirements.","Kiểm tra đầu ra và xác định lỗi hoặc sai lệch so với yêu cầu.","A sample of completed work is tested against acceptance criteria.","Mẫu công việc hoàn thành được kiểm tra theo tiêu chí nghiệm thu."],["Continuous improvement","Cải tiến liên tục","Use repeated learning cycles to improve processes and outcomes.","Dùng chu kỳ học hỏi lặp lại để cải thiện quy trình và kết quả.","The team applies lessons from each cycle to the next.","Nhóm áp dụng bài học từ mỗi chu kỳ vào chu kỳ tiếp theo."],["Team development","Phát triển đội nhóm","Understand how team relationships and performance evolve over time.","Hiểu cách quan hệ và hiệu suất nhóm phát triển theo thời gian.","A manager adapts support as a team moves through development stages.","Quản lý điều chỉnh hỗ trợ khi nhóm đi qua các giai đoạn phát triển."],["Data storytelling","Kể chuyện bằng dữ liệu","Present data with context and a clear message for a specific audience.","Trình bày dữ liệu kèm bối cảnh và thông điệp rõ ràng cho đối tượng cụ thể.","A report explains what a metric means and why it matters.","Báo cáo giải thích chỉ số có ý nghĩa gì và vì sao quan trọng."],["Project closure","Kết thúc dự án","Confirm completion, hand over outputs, document lessons, and release resources.","Xác nhận hoàn thành, bàn giao đầu ra, ghi nhận bài học và giải phóng nguồn lực.","The team obtains acceptance and archives final project records.","Nhóm nhận xác nhận nghiệm thu và lưu trữ hồ sơ cuối dự án."]]},{"group":"Google Project Management","title":"Agile Project Management","modules":["The fundamentals of Agile","Scrum 101","Implementing Scrum","Applying Agile in the organization"],"topics":[["Agile values","Giá trị Agile","Prioritize people, working outcomes, collaboration, and adaptation to change.","Ưu tiên con người, kết quả hoạt động, cộng tác và thích ứng với thay đổi.","A team responds to new learning rather than rigidly following an outdated plan.","Nhóm phản hồi thông tin mới thay vì cứng nhắc theo kế hoạch lỗi thời."],["Scrum pillars","Trụ cột Scrum","Use transparency, inspection, and adaptation to support empirical process control.","Dùng minh bạch, kiểm tra và thích ứng để hỗ trợ kiểm soát quy trình thực nghiệm.","The team makes work visible, reviews results, and adjusts its approach.","Nhóm làm rõ công việc, xem xét kết quả và điều chỉnh cách làm."],["Scrum roles","Vai trò Scrum","Distinguish Product Owner, Scrum Master, and Developers by their accountabilities.","Phân biệt Product Owner, Scrum Master và Developers theo trách nhiệm.","The team clarifies who maximizes product value and who coaches Scrum practice.","Nhóm làm rõ ai tối đa hóa giá trị sản phẩm và ai huấn luyện thực hành Scrum."],["Product Backlog","Product Backlog","Maintain an ordered list of work needed to improve the product.","Duy trì danh sách công việc được sắp xếp ưu tiên để cải thiện sản phẩm.","The team reviews and reorders upcoming product work as it learns.","Nhóm xem xét và sắp xếp lại công việc sản phẩm khi có thêm hiểu biết."],["Backlog refinement","Tinh chỉnh backlog","Clarify, split, estimate, and reorder backlog items so they are ready for selection.","Làm rõ, chia nhỏ, ước tính và sắp xếp lại mục backlog để sẵn sàng lựa chọn.","The team breaks a large story into smaller understandable items.","Nhóm chia câu chuyện lớn thành các mục nhỏ dễ hiểu."],["Sprint planning","Lập kế hoạch Sprint","Agree on why the sprint matters, what can be done, and how work will be completed.","Thống nhất mục tiêu Sprint, việc có thể hoàn thành và cách thực hiện.","The Scrum Team selects backlog items and creates a plan for the sprint.","Nhóm Scrum chọn mục backlog và lập kế hoạch cho Sprint."],["Daily Scrum","Daily Scrum","Inspect progress toward the Sprint Goal and adapt the plan for the next day.","Kiểm tra tiến độ hướng tới Sprint Goal và điều chỉnh kế hoạch cho ngày tiếp theo.","Developers coordinate their work and surface impediments.","Developers điều phối công việc và nêu trở ngại."],["Sprint Review","Sprint Review","Inspect the increment with stakeholders and adapt the Product Backlog.","Kiểm tra phần tăng trưởng sản phẩm với bên liên quan và điều chỉnh Product Backlog.","The team gathers feedback on the latest usable increment.","Nhóm thu thập phản hồi về phần tăng trưởng có thể sử dụng mới nhất."],["Sprint Retrospective","Sprint Retrospective","Inspect how the team worked and identify improvements for the next sprint.","Xem xét cách nhóm làm việc và xác định cải tiến cho Sprint tiếp theo.","The team agrees on a practical process improvement.","Nhóm thống nhất một cải tiến quy trình thiết thực."],["Value roadmap","Lộ trình giá trị","Sequence product outcomes around customer value and learning over time.","Sắp xếp kết quả sản phẩm theo giá trị khách hàng và học hỏi theo thời gian.","A roadmap communicates intended outcomes rather than only fixed feature dates.","Lộ trình truyền đạt kết quả mong muốn thay vì chỉ ngày ra mắt tính năng cố định."]]},{"group":"Google Project Management","title":"Capstone: Applying Project Management in the Real World","modules":["Initiating a project","Building out a project plan","Maintaining quality","Effective stakeholder communication"],"topics":[["Requirements analysis","Phân tích yêu cầu","Extract needs, constraints, and acceptance expectations from project documents and stakeholders.","Rút ra nhu cầu, ràng buộc và kỳ vọng nghiệm thu từ tài liệu và bên liên quan.","The project manager reviews source documents before defining deliverables.","Quản lý dự án xem tài liệu nguồn trước khi xác định sản phẩm bàn giao."],["Charter alignment","Thống nhất điều lệ","Use the charter to align stakeholders on purpose, scope, goals, and authority.","Dùng điều lệ để thống nhất mục đích, phạm vi, mục tiêu và thẩm quyền.","Stakeholders review the charter before detailed work proceeds.","Các bên xem xét điều lệ trước khi công việc chi tiết tiếp tục."],["SMART goals","Mục tiêu SMART","Translate broad aims into specific, measurable, achievable, relevant, time-bound targets.","Chuyển mục tiêu rộng thành chỉ tiêu cụ thể, đo lường được, khả thi, phù hợp và có hạn.","The team turns a general improvement wish into a dated measurable outcome.","Nhóm chuyển mong muốn cải thiện chung thành kết quả đo lường được có thời hạn."],["Task prioritization","Ưu tiên nhiệm vụ","Order work based on value, dependencies, urgency, and available capacity.","Sắp xếp công việc theo giá trị, phụ thuộc, mức khẩn cấp và năng lực hiện có.","The project lead sequences tasks to protect a critical milestone.","Quản lý sắp xếp nhiệm vụ để bảo vệ cột mốc quan trọng."],["Milestone planning","Lập kế hoạch cột mốc","Represent important checkpoints that show progress toward project outcomes.","Thể hiện điểm kiểm tra quan trọng cho thấy tiến độ hướng tới kết quả dự án.","A plan marks approval and handover points.","Kế hoạch đánh dấu các điểm phê duyệt và bàn giao."],["Quality evaluation","Đánh giá chất lượng","Compare deliverables with defined standards and acceptance criteria.","So sánh sản phẩm bàn giao với tiêu chuẩn và tiêu chí nghiệm thu đã xác định.","The team checks whether the output meets documented requirements.","Nhóm kiểm tra đầu ra có đáp ứng yêu cầu được ghi nhận hay không."],["Stakeholder reporting","Báo cáo bên liên quan","Tailor project information and evidence to stakeholder decisions and needs.","Điều chỉnh thông tin và bằng chứng dự án theo quyết định và nhu cầu của bên liên quan.","An executive summary highlights status, risks, and decisions needed.","Bản tóm tắt điều hành nêu trạng thái, rủi ro và quyết định cần thiết."],["Negotiation","Đàm phán","Seek workable agreements by understanding interests and trade-offs.","Tìm thỏa thuận khả thi bằng cách hiểu lợi ích và sự đánh đổi.","A manager discusses scope options when time and budget cannot both expand.","Quản lý thảo luận lựa chọn phạm vi khi không thể đồng thời tăng thời gian và ngân sách."],["Lessons learned","Bài học kinh nghiệm","Capture what worked, what did not, and recommendations for future work.","Ghi nhận điều hiệu quả, chưa hiệu quả và khuyến nghị cho công việc sau.","The team documents lessons before closing and releasing members.","Nhóm ghi lại bài học trước khi kết thúc và giải phóng thành viên."],["Project portfolio artifacts","Hồ sơ minh chứng dự án","Organize project documents that demonstrate planning, execution, and outcomes.","Sắp xếp tài liệu chứng minh việc lập kế hoạch, thực thi và kết quả.","A learner assembles a charter, plan, tracker, and report as work samples.","Người học tập hợp điều lệ, kế hoạch, bảng theo dõi và báo cáo làm minh chứng."]]},{"group":"Google Project Management","title":"Accelerate Your Job Search with AI","modules":["Uncover Your Transferable Skills with AI","Plan Your Job Search with AI","Manage Your Job Applications with AI","Prepare and Practice for Interviews with AI"],"topics":[["Transferable skills","Kỹ năng chuyển đổi","Identify capabilities from previous experiences that apply to a new role.","Xác định năng lực từ trải nghiệm trước đây có thể áp dụng cho vai trò mới.","A former teacher maps planning and facilitation experience to project coordination.","Một giáo viên cũ liên hệ kinh nghiệm lập kế hoạch và điều phối với vị trí điều phối dự án."],["Career identity statement","Tuyên bố định vị nghề nghiệp","Summarize professional strengths, experience, and the value offered to employers.","Tóm tắt thế mạnh, kinh nghiệm và giá trị nghề nghiệp mang lại cho nhà tuyển dụng.","A candidate explains the work they do well and the outcomes they enable.","Ứng viên giải thích công việc mình làm tốt và kết quả có thể tạo ra."],["Job search plan","Kế hoạch tìm việc","Set target roles, timelines, actions, and a repeatable application routine.","Đặt vai trò mục tiêu, thời hạn, hành động và quy trình ứng tuyển lặp lại.","A job seeker schedules research, applications, networking, and follow-ups.","Người tìm việc lên lịch nghiên cứu, ứng tuyển, kết nối và theo dõi."],["Resume tailoring","Điều chỉnh CV","Align evidence and wording in a resume with the requirements of a specific role.","Điều chỉnh bằng chứng và cách diễn đạt CV theo yêu cầu vị trí cụ thể.","A candidate highlights relevant project coordination achievements for a role.","Ứng viên nhấn mạnh thành tích điều phối dự án phù hợp vị trí."],["Professional brand","Thương hiệu nghề nghiệp","Present a consistent, credible picture of skills and professional value.","Thể hiện hình ảnh nhất quán, đáng tin cậy về kỹ năng và giá trị nghề nghiệp.","A profile and resume communicate a coherent professional story.","Hồ sơ và CV truyền tải câu chuyện nghề nghiệp mạch lạc."],["Application tracker","Bảng theo dõi ứng tuyển","Record roles, dates, status, contacts, and next actions in one place.","Ghi nhận vị trí, ngày tháng, trạng thái, liên hệ và hành động tiếp theo tại một nơi.","A spreadsheet helps prevent missed deadlines and forgotten follow-ups.","Bảng tính giúp tránh bỏ lỡ hạn chót và quên theo dõi."],["Networking","Kết nối nghề nghiệp","Build relevant professional relationships through purposeful, respectful outreach.","Xây dựng quan hệ nghề nghiệp phù hợp qua tiếp cận có mục đích và tôn trọng.","A candidate asks an experienced project manager for an informational conversation.","Ứng viên đề nghị một quản lý dự án giàu kinh nghiệm trò chuyện chia sẻ thông tin."],["Prompt engineering","Thiết kế câu lệnh","Give AI clear context, task, constraints, and desired output for useful assistance.","Cung cấp bối cảnh, nhiệm vụ, giới hạn và đầu ra mong muốn để AI hỗ trợ hữu ích.","A user specifies a target job and asks for evidence-based resume feedback.","Người dùng nêu vị trí mục tiêu và yêu cầu góp ý CV dựa trên bằng chứng."],["AI verification","Kiểm chứng nội dung AI","Review AI-generated claims for accuracy, relevance, privacy, and authenticity.","Rà soát nội dung AI tạo ra về độ chính xác, phù hợp, quyền riêng tư và tính chân thực.","A candidate checks every suggested achievement against real experience.","Ứng viên kiểm tra mọi thành tích được đề xuất với trải nghiệm thực tế."],["Interview practice","Luyện phỏng vấn","Prepare structured, evidence-based examples and practice clear responses.","Chuẩn bị ví dụ có cấu trúc, dựa trên bằng chứng và luyện trả lời rõ ràng.","A candidate rehearses a concise example of resolving a project challenge.","Ứng viên luyện một ví dụ ngắn gọn về giải quyết thách thức dự án."]]}];
const state={pack:0,index:0,answers:{},checked:{},submitted:false,hints:false,review:false,revealed:false};
const STORAGE_KEY="yoshivn-coursera-quiz-v2";
function readStore(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}");}catch(e){return {};}}
function savePackState(){try{const all=readStore();all[state.pack]={index:state.index,answers:state.answers,checked:state.checked,submitted:state.submitted,savedAt:new Date().toISOString()};localStorage.setItem(STORAGE_KEY,JSON.stringify(all));}catch(e){console.warn("Progress could not be saved in this browser.",e);}}
function loadPackState(i){const p=readStore()[i]||{};const validAnswers={};Object.entries(p.answers||{}).forEach(([k,v])=>{const n=Number(k),q=questionBanks[i]?.[n];if(q&&Array.isArray(v)){const clean=[...new Set(v.map(Number).filter(x=>Number.isInteger(x)&&x>=0&&x<q.options.length))];if(clean.length&&clean.length<=q.options.length)validAnswers[n]=clean;}});const validChecked={};Object.keys(p.checked||{}).forEach(k=>{const n=Number(k);if(questionBanks[i]?.[n]&&validAnswers[n]?.length)validChecked[n]=true;});return {index:Number.isInteger(p.index)&&p.index>=0&&p.index<50?p.index:0,answers:validAnswers,checked:validChecked,submitted:!!p.submitted&&Object.keys(validAnswers).length===50};}
const $=id=>document.getElementById(id);
function buildQuestions(course){
 const topics=course.topics,qs=[];
 const templates=[["A team faces this situation: ","Một nhóm gặp tình huống sau: ","Which concept should guide its next step?","Khái niệm nào nên định hướng bước tiếp theo?"],["The team wants to address this need: ","Nhóm muốn giải quyết nhu cầu sau: ","Which concept is most directly relevant?","Khái niệm nào liên quan trực tiếp nhất?"],["Consider this challenge: ","Hãy xem xét thách thức sau: ","Which concept best fits the challenge?","Khái niệm nào phù hợp nhất với thách thức?"],["A practitioner is working on this issue: ","Người thực hành đang xử lý vấn đề sau: ","Which concept describes the needed approach?","Khái niệm nào mô tả cách tiếp cận cần thiết?"]];
 topics.forEach((t,ti)=>{for(let v=0;v<5;v++){const multi=v===2,temp=templates[(ti+v)%templates.length];
 const promptEn=multi?"Select the TWO statements that accurately describe "+t[0]+": "+t[4]:temp[0]+t[4]+" "+temp[2];
 const promptVi=multi?"Chọn HAI phát biểu mô tả chính xác "+t[1]+": "+t[5]:temp[1]+t[5]+" "+temp[3];let options,correct;
 if(multi){const d1=topics[(ti+3)%topics.length],d2=topics[(ti+6)%topics.length];const raw=[{en:t[2],vi:t[3],ok:true,source:t},{en:t[4],vi:t[5],ok:true,source:t},{en:d1[2],vi:d1[3],ok:false,source:d1},{en:d2[4],vi:d2[5],ok:false,source:d2}];const shift=(ti+v)%4;for(let k=0;k<shift;k++)raw.push(raw.shift());options=raw.map(o=>({en:o.en,vi:o.vi,ok:o.ok,whyEn:o.ok?"This statement accurately describes "+t[0]+": "+t[2]:"This statement describes "+o.source[0]+", not "+t[0]+".",whyVi:o.ok?"Phát biểu này mô tả chính xác "+t[1]+": "+t[3]:"Phát biểu này mô tả "+o.source[1]+", không phải "+t[1]+"."}));correct=options.map((o,i)=>o.ok?i:-1).filter(i=>i>=0);
 }else{const indices=[ti,(ti+2)%topics.length,(ti+5)%topics.length,(ti+7)%topics.length],raw=indices.map(ix=>({ix,ok:ix===ti})),shift=(ti+v)%4;for(let k=0;k<shift;k++)raw.push(raw.shift());options=raw.map(o=>{const x=topics[o.ix];return {en:x[0]+" — "+x[2],vi:x[1]+" — "+x[3],ok:o.ok,whyEn:o.ok?"This concept fits because "+x[2].charAt(0).toLowerCase()+x[2].slice(1):"This option focuses on "+x[2].charAt(0).toLowerCase()+x[2].slice(1)+"; it does not directly answer the stated situation.",whyVi:o.ok?"Khái niệm này phù hợp vì "+x[3].charAt(0).toLowerCase()+x[3].slice(1):"Lựa chọn này tập trung vào "+x[3].charAt(0).toLowerCase()+x[3].slice(1)+"; nó không trực tiếp giải quyết tình huống đã nêu."};});correct=options.map((o,i)=>o.ok?i:-1).filter(i=>i>=0);}
 qs.push({type:multi?"multi":"single",en:promptEn,vi:promptVi,options,correct,hintEn:"Look for the underlying need, process, or decision in the scenario. Avoid choosing a tool merely because it sounds familiar.",hintVi:"Hãy xác định nhu cầu, quy trình hoặc quyết định cốt lõi trong tình huống. Đừng chọn công cụ chỉ vì tên gọi quen thuộc.",explainEn:"The key idea is "+t[0]+": "+t[2],explainVi:"Ý chính là "+t[1]+": "+t[3]});
 }});return qs;
}
const questionBanks=courses.map(buildQuestions);
function renderPackList(){$("packSelect").innerHTML=courses.map((c,i)=>'<option value="'+i+'">'+(i+1)+'. '+c.title+'</option>').join("");$("packList").innerHTML=courses.map((c,i)=>'<button class="pack-btn '+(i===state.pack?"active":"")+'" data-pack="'+i+'"><b>'+(i+1)+'. '+c.title+'</b><br><span class="small">50 questions · '+c.group+'</span></button>').join("");document.querySelectorAll("[data-pack]").forEach(b=>b.onclick=()=>selectPack(+b.dataset.pack));$("packSelect").onchange=e=>selectPack(+e.target.value);}
function selectPack(i){state.pack=i;const saved=loadPackState(i);state.index=saved.index;state.answers=saved.answers;state.checked=saved.checked;state.submitted=saved.submitted;state.hints=false;state.review=false;state.revealed=false;document.body.classList.add("quiz-active");document.body.classList.remove("review-mode");$("result").hidden=true;$("summaryActions").hidden=true;$("review").hidden=true;$("questionNav").hidden=false;$("revealToggle").disabled=!Object.values(state.checked).some(Boolean)&&!state.submitted;renderPackList();renderCourse();renderQuestion();if(state.submitted)showSummary();}
function backToPacks(){savePackState();document.body.classList.remove("quiz-active","review-mode");$("revealToggle").disabled=true;$("revealToggle").textContent="Reveal answers / Hiện đáp án";renderPackList();}
function restartCurrentPack(){try{const all=readStore();delete all[state.pack];localStorage.setItem(STORAGE_KEY,JSON.stringify(all));}catch(e){}selectPack(state.pack);}
function renderCourse(){const c=courses[state.pack];$("groupLabel").textContent=c.group;$("courseTitle").textContent=c.title;$("courseMeta").textContent="50 questions · 40 single-select + 10 multi-select · English / Vietnamese";$("curriculum").innerHTML=c.modules.map((m,i)=>'<details '+(i===0?"open":"")+'><summary>'+m+'</summary><ul><li>Concept review and application / Ôn tập và vận dụng</li><li>Scenario-based practice / Câu hỏi tình huống</li></ul></details>').join("");}
function selected(i){return state.answers[i]||[]}
function renderQuestion(){const q=questionBanks[state.pack][state.index],saved=selected(state.index),checked=!!state.checked[state.index];$("qNumber").textContent="Question "+(state.index+1)+" of 50";$("qType").textContent=q.type==="multi"?"Multi-select · choose all that apply":"Single-select · choose one";$("promptEn").textContent=q.en;$("promptVi").textContent=q.vi;$("instruction").textContent=q.type==="multi"?"Select all correct answers. / Chọn tất cả đáp án đúng.":"Select one answer. / Chọn một đáp án.";
 $("options").innerHTML=q.options.map((o,i)=>'<label class="option '+(checked&&state.revealed?(o.ok?"correct":(saved.includes(i)?"wrong":"")):"")+'"><input type="'+(q.type==="multi"?"checkbox":"radio")+'" name="answer" value="'+i+'" '+(saved.includes(i)?"checked":"")+' '+(checked?"disabled":"")+'><span><strong class="en">'+String.fromCharCode(65+i)+". "+o.en+'</strong><small class="viet">'+o.vi+'</small>'+(checked&&state.revealed?'<small class="explanation"><b>'+(o.ok?"✓ ":"")+'</b><span class="en">'+o.whyEn+'</span><span class="viet">'+o.whyVi+'</span></small>':"")+'</span></label>').join("");
 document.querySelectorAll("#options input").forEach(el=>el.onchange=()=>{let a=selected(state.index),n=+el.value;state.answers[state.index]=q.type==="multi"?(el.checked?[...a,n]:a.filter(x=>x!==n)):[n];savePackState();updateStats();renderNav();});
 $("hintEn").textContent=q.hintEn;$("hintVi").textContent=q.hintVi;$("hint").hidden=!state.hints;$("feedback").hidden=!(checked&&state.revealed);$("feedback").innerHTML=checked&&state.revealed?'<b>Explanation / Giải thích</b><p class="en">'+q.explainEn+'</p><p class="viet">'+q.explainVi+'</p>':"";
 $("prev").disabled=state.index===0;$("next").disabled=state.index===49;$("check").disabled=checked||saved.length===0;$("check").textContent=checked?"Answer locked / Đã chốt":"Lock answer / Chốt trả lời";$("submit").disabled=state.submitted||Object.keys(state.answers).filter(k=>state.answers[k].length).length!==50;
 updateStats();renderNav();applyLanguage();}
function renderNav(){$("navgrid").innerHTML=questionBanks[state.pack].map((q,i)=>'<button class="'+(i===state.index?"current ":"")+(selected(i).length?"answered ":"")+(state.checked[i]?"locked":"")+'" data-q="'+i+'" aria-label="Question '+(i+1)+'">'+(i+1)+'</button>').join("");document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{state.index=+b.dataset.q;state.revealed=false;savePackState();renderQuestion();});}
function updateStats(){const done=Object.keys(state.answers).filter(k=>state.answers[k].length).length;$("revealToggle").disabled=!state.submitted&&!Object.values(state.checked).some(Boolean);$("revealToggle").textContent=state.revealed?"Hide answers / Ẩn đáp án":"Reveal answers / Hiện đáp án";$("answered").textContent=done+"/50";$("navProgress").textContent=done+"/50 completed / đã hoàn thành";$("progressBar").style.width=(done/50*100)+"%";if(state.submitted){const s=scorePack();$("score").textContent=(s*.2).toFixed(1)+"/10";$("accuracy").textContent=Math.round(s/50*100)+"%";}else{$("score").textContent="—";$("accuracy").textContent="—";}}
function checkCurrent(){if(state.checked[state.index]||!selected(state.index).length)return;state.checked[state.index]=true;state.revealed=false;savePackState();renderQuestion();}
function scorePack(){return questionBanks[state.pack].reduce((sum,q,i)=>sum+(selected(i).slice().sort().join(",")===q.correct.slice().sort().join(",")?1:0),0);}
function submitPack(){if(state.submitted)return;const done=Object.keys(state.answers).filter(k=>state.answers[k].length).length;if(done!==50)return;state.submitted=true;state.revealed=false;questionBanks[state.pack].forEach((q,i)=>state.checked[i]=true);savePackState();renderQuestion();const s=scorePack(),accuracy=Math.round(s/50*100),points=(s*.2).toFixed(1);showSummary();$("summaryActions").hidden=false;$("submit").disabled=true;updateStats();$("result").scrollIntoView({behavior:"smooth",block:"start"});}
function showSummary(){const s=scorePack(),accuracy=Math.round(s/50*100),points=(s*.2).toFixed(1);$("result").hidden=false;$("result").innerHTML='<h2>Exam summary / Tổng kết bài thi</h2><div class="stats"><div class="stat"><b>'+s+'/50</b><span class="small">Correct / Số câu đúng</span></div><div class="stat"><b>'+accuracy+'%</b><span class="small">Accuracy / Tỷ lệ đúng</span></div><div class="stat"><b>'+points+'/10</b><span class="small">Points earned / Điểm đạt được</span></div></div><p>Each correct answer earns 0.2 points. / Mỗi câu đúng được 0,2 điểm.</p>';$("summaryActions").hidden=false;}
function showReview(){if(!state.submitted)return;document.body.classList.add("review-mode");$("review").hidden=false;$("review").innerHTML=questionBanks[state.pack].map((q,i)=>{const a=selected(i),ok=a.slice().sort().join(",")===q.correct.slice().sort().join(","),letters=x=>x.map(n=>String.fromCharCode(65+n)).join(", ");return '<article class="review-item"><h3>'+(i+1)+'. '+(ok?"✓ Correct / Đúng":"✗ Incorrect / Chưa đúng")+'</h3><p class="en">'+q.en+'</p><p class="viet">'+q.vi+'</p><p><b>Your answer / Bạn chọn:</b> '+(a.length?letters(a):"—")+' · <b>Correct / Đáp án đúng:</b> '+letters(q.correct)+'</p><p class="en">'+q.explainEn+'</p><p class="viet">'+q.explainVi+'</p></article>';}).join("");$("review").scrollIntoView({behavior:"smooth",block:"start"});applyLanguage();}
function endExam(){backToPacks();}
$("check").onclick=checkCurrent;$("prev").onclick=()=>{state.index--;state.revealed=false;savePackState();renderQuestion();};$("next").onclick=()=>{state.index++;state.revealed=false;savePackState();renderQuestion();};$("submit").onclick=submitPack;$("restart").onclick=()=>{if(confirm("Restart this pack? / Làm lại bộ câu hỏi?"))restartCurrentPack();};$("back").onclick=()=>{if(confirm("Leave this pack? Your progress will be cleared. / Quay lại? Tiến độ hiện tại sẽ bị xóa."))backToPacks();};$("toggleHints").onclick=()=>{state.hints=!state.hints;renderQuestion();};$("langToggle").onclick=()=>{document.body.classList.toggle("lang-en");document.body.classList.toggle("lang-vi");applyLanguage();};function applyLanguage(){$("langToggle").textContent=document.body.classList.contains("lang-vi")?"VI / EN":"EN / VI";} $("revealToggle").onclick=()=>{if(state.submitted||Object.values(state.checked).some(Boolean)){state.revealed=!state.revealed;$("revealToggle").textContent=state.revealed?"Hide answers / Ẩn đáp án":"Reveal answers / Hiện đáp án";renderQuestion();}};$("endExam").onclick=endExam;$("retryExam").onclick=()=>restartCurrentPack();$("reviewExam").onclick=showReview;
renderPackList();renderCourse();applyLanguage();


/* ===== Original script 2 main ===== */
/* Language, recovery, and content-integrity layer */
(function(){
  const BACKUP_KEY = STORAGE_KEY + "-backup";
  const originalRenderQuestion = renderQuestion;
  const originalRenderCourse = renderCourse;
  const originalShowReview = showReview;

  function safeParse(value){try{return value?JSON.parse(value):{};}catch(_){return null;}}
  readStore = function(){
    try{
      const primary=safeParse(localStorage.getItem(STORAGE_KEY));
      if(primary && typeof primary==="object") return primary;
      const backup=safeParse(localStorage.getItem(BACKUP_KEY));
      return backup && typeof backup==="object" ? backup : {};
    }catch(_){return {};}
  };
  savePackState = function(){
    try{
      const all=readStore();
      all[state.pack]={index:state.index,answers:state.answers,checked:state.checked,submitted:state.submitted,savedAt:new Date().toISOString(),schemaVersion:3};
      const serialized=JSON.stringify(all);
      localStorage.setItem(BACKUP_KEY,serialized);
      localStorage.setItem(STORAGE_KEY,serialized);
      const status=$("saveStatus");
      if(status) status.textContent=currentLanguage()==="vi"?"Đã lưu tiến độ trên thiết bị này":"Progress saved on this device";
    }catch(e){
      const status=$("saveStatus");
      if(status) status.textContent=currentLanguage()==="vi"?"Không thể lưu — hãy kiểm tra dung lượng trình duyệt":"Could not save — check browser storage";
      console.warn("Quiz progress could not be saved.",e);
    }
  };
  loadPackState = function(i){
    const p=readStore()[i]||{}, validAnswers={}, validChecked={};
    Object.entries(p.answers||{}).forEach(([key,value])=>{
      const n=Number(key),q=questionBanks[i]&&questionBanks[i][n];
      if(!q||!Array.isArray(value)) return;
      const clean=[...new Set(value.map(Number).filter(x=>Number.isInteger(x)&&x>=0&&x<q.options.length))].sort((a,b)=>a-b);
      if(clean.length && (q.type==="single"?clean.length===1:clean.length<=q.options.length)) validAnswers[n]=clean;
    });
    Object.keys(p.checked||{}).forEach(key=>{
      const n=Number(key);
      if(questionBanks[i]&&questionBanks[i][n]&&validAnswers[n]) validChecked[n]=true;
    });
    const complete=Object.keys(validAnswers).length===50;
    const submitted=!!p.submitted&&complete;
    if(submitted) for(let n=0;n<50;n++) validChecked[n]=true;
    return {index:Number.isInteger(p.index)&&p.index>=0&&p.index<50?p.index:0,answers:validAnswers,checked:validChecked,submitted};
  };

  function currentLanguage(){return document.body.classList.contains("lang-vi")?"vi":"en";}
  const labels={
    en:{
      title:"Coursera Bilingual Quiz Library",
      subtitle:"550 original practice questions · 11 packs · English + Vietnamese · Single-select and multi-select · Automatic scoring and explanations.",
      toolbar:"Coursera Quiz",choose:"Choose a quiz pack",course:"Course",curriculum:"Course curriculum",
      questions:"Questions",back:"← Back",restart:"Restart Pack",hint:"Hint",completed:"Completed",
      score:"Score",accuracy:"Accuracy",previous:"← Previous",next:"Next →",lock:"Lock answer",
      locked:"Answer locked",finish:"Finish exam",summary:"Exam summary",correct:"Correct",
      points:"Points earned",each:"Each correct answer earns 0.2 points.",
      end:"End exam",retake:"Retake exam",review:"Review exam",saved:"Progress saved on this device",
      selectOne:"Select one answer.",selectAll:"Select all correct answers.",
      single:"Single-select · choose one",multi:"Multi-select · choose all that apply",
      leave:"Return to pack list? Your saved progress will be kept.",
      restartConfirm:"Restart this pack? All saved answers in this pack will be cleared.",
      correctAnswer:"Correct answer",yourAnswer:"Your answer",notAnswered:"Not answered"
    },
    vi:{
      title:"Thư viện câu hỏi Coursera song ngữ",
      subtitle:"550 câu hỏi luyện tập · 11 bộ · Tiếng Anh + Tiếng Việt · Một hoặc nhiều đáp án đúng · Tự động chấm điểm và giải thích.",
      toolbar:"Trắc nghiệm Coursera",choose:"Chọn bộ câu hỏi",course:"Khóa học",curriculum:"Giáo trình khóa học",
      questions:"Câu hỏi",back:"← Quay lại",restart:"Làm lại bộ câu hỏi",hint:"Gợi ý",completed:"Đã hoàn thành",
      score:"Điểm",accuracy:"Tỷ lệ đúng",previous:"← Câu trước",next:"Câu sau →",lock:"Chốt trả lời",
      locked:"Đã chốt đáp án",finish:"Hoàn thành bài thi",summary:"Tổng kết bài thi",correct:"Số câu đúng",
      points:"Điểm đạt được",each:"Mỗi câu trả lời đúng được 0,2 điểm.",
      end:"Kết thúc bài thi",retake:"Làm lại bài thi",review:"Xem lại bài thi",saved:"Đã lưu tiến độ trên thiết bị này",
      selectOne:"Chọn một đáp án.",selectAll:"Chọn tất cả đáp án đúng.",
      single:"Một đáp án đúng",multi:"Nhiều đáp án đúng",
      leave:"Quay lại danh sách bộ câu hỏi? Tiến độ đã lưu sẽ được giữ nguyên.",
      restartConfirm:"Làm lại bộ câu hỏi này? Toàn bộ câu trả lời đã lưu của bộ này sẽ bị xóa.",
      correctAnswer:"Đáp án đúng",yourAnswer:"Câu trả lời của bạn",notAnswered:"Chưa trả lời"
    }
  };
  function setText(id,value){const el=$(id);if(el)el.textContent=value;}
  applyLanguage=function(){
    const lang=currentLanguage(),t=labels[lang];
    document.documentElement.lang=lang;
    setText("langToggle",lang==="vi"?"VI / EN":"EN / VI");
    const h=document.querySelector("header h1");if(h)h.textContent=t.title;
    const p=document.querySelector("header p");if(p)p.textContent=t.subtitle;
    const toolbarTitle=document.querySelector(".toolbar-title");if(toolbarTitle)toolbarTitle.textContent=t.toolbar;
    const chooser=document.querySelector("#packChooser h2");if(chooser)chooser.textContent=t.choose;
    const courseLabel=document.querySelector('label[for="packSelect"]');if(courseLabel)courseLabel.textContent=t.course;
    const curriculum=document.querySelector("#packChooser .curriculum h3");if(curriculum)curriculum.textContent=t.curriculum;
    const navTitle=$("#questionNav h3");if(navTitle)navTitle.textContent=t.questions;
    setText("back",t.back);setText("restart",t.restart);setText("toggleHints",t.hint);
    const statLabels=document.querySelectorAll("#quizPanel .stats .stat .small");
    if(statLabels.length>=3){statLabels[0].textContent=t.completed;statLabels[1].textContent=t.score;statLabels[2].textContent=t.accuracy;}
    setText("prev",t.previous);setText("next",t.next);
    setText("check",state.checked[state.index]?t.locked:t.lock);
    setText("submit",t.finish);setText("endExam",t.end);setText("retryExam",t.retake);setText("reviewExam",t.review);
    const resultTitle=$("#result h2");if(resultTitle)resultTitle.textContent=t.summary;
    const hintTitle=$("#hint b");if(hintTitle)hintTitle.textContent=t.hint;
    const q=questionBanks[state.pack]&&questionBanks[state.pack][state.index];
    if(q){setText("qType",lang==="vi"?(q.type==="multi"?t.multi:t.single):(q.type==="multi"?t.multi:t.single));setText("instruction",q.type==="multi"?t.selectAll:t.selectOne);}
    const resultStats=$("#result .stats");
    if(resultStats){const spans=resultStats.querySelectorAll(".small");if(spans.length>=3){spans[0].textContent=t.correct;spans[1].textContent=t.accuracy;spans[2].textContent=t.points;}}
    const resultP=$("#result>p");if(resultP)resultP.textContent=t.each;
    const saveStatus=$("#saveStatus");if(saveStatus&&!saveStatus.textContent)saveStatus.textContent=t.saved;
    const reveal=$("#revealToggle");if(reveal)reveal.textContent=state.revealed?(lang==="vi"?"Ẩn đáp án":"Hide answers"):(lang==="vi"?"Hiện đáp án":"Reveal answers");
    const navProgress=$("#navProgress");if(navProgress){const n=Object.keys(state.answers).filter(k=>state.answers[k]&&state.answers[k].length).length;navProgress.textContent=lang==="vi"?n+"/50 câu đã trả lời":n+"/50 completed";}
    const qNumber=$("#qNumber");if(qNumber)qNumber.textContent=lang==="vi"?"Câu hỏi "+(state.index+1)+"/50":"Question "+(state.index+1)+" of 50";
    const courseMeta=$("#courseMeta");if(courseMeta)courseMeta.textContent=lang==="vi"?"50 câu hỏi · 40 câu một đáp án + 10 câu nhiều đáp án · Song ngữ":"50 questions · 40 single-select + 10 multi-select · English / Vietnamese";
    document.querySelectorAll("#packList .pack-btn .small").forEach(el=>{const group=courses[Number(el.closest("[data-pack]").dataset.pack)].group;el.textContent=lang==="vi"?"50 câu hỏi · "+group:"50 questions · "+group;});
    const explanation=$("#feedback b");if(explanation)explanation.textContent=lang==="vi"?"Giải thích":"Explanation";
    const footer=document.querySelector("footer");if(footer)footer.textContent=lang==="vi"?"Tài liệu luyện tập độc lập, không liên kết, không được Coursera bảo trợ và không sao chép bài đánh giá có chấm điểm của Coursera. Câu hỏi được biên soạn mới dựa trên chủ đề khóa học đã công bố.":"Independent practice resource. Not affiliated with, endorsed by, or reproducing Coursera graded assessments. Questions are original study materials based on published course topics.";
  };
  renderQuestion=function(){originalRenderQuestion();applyLanguage();};
  renderCourse=function(){originalRenderCourse();applyLanguage();};
  showReview=function(){
    originalShowReview();
    const lang=currentLanguage(),t=labels[lang];
    document.querySelectorAll("#review .review-item").forEach(item=>{
      const p=item.querySelectorAll("p");
      if(p.length>=3){
        const answerLine=p[2];
        answerLine.innerHTML=answerLine.innerHTML.replace("Your answer / Bạn chọn:",t.yourAnswer+":").replace("Correct / Đáp án đúng:",t.correctAnswer+":");
      }
    });
    applyLanguage();
  };

  // Make the language preference persistent and initialize the whole interface in English.
  try{
    const lang=localStorage.getItem(STORAGE_KEY+"-language");
    document.body.classList.remove("lang-en","lang-vi");
    document.body.classList.add(lang==="vi"?"lang-vi":"lang-en");
  }catch(_){document.body.classList.add("lang-en");}
  const oldLangClick=$("langToggle").onclick;
  $("langToggle").onclick=function(){
    const next=currentLanguage()==="vi"?"en":"vi";
    document.body.classList.remove("lang-en","lang-vi");
    document.body.classList.add(next==="vi"?"lang-vi":"lang-en");
    try{localStorage.setItem(STORAGE_KEY+"-language",next);}catch(_){}
    applyLanguage();
  };

  // Add a visible save indicator without changing the existing quiz layout.
  const progressLabel=document.createElement("div");
  progressLabel.id="saveStatus";progressLabel.className="small";progressLabel.setAttribute("role","status");
  const progress=$("progressBar").parentElement;
  progress.insertAdjacentElement("afterend",progressLabel);

  // Validate every generated pack before allowing a learner to start.
  function auditQuestionBanks(){
    const errors=[];
    if(questionBanks.length!==courses.length) errors.push("Course and question-bank counts do not match.");
    questionBanks.forEach((bank,packIndex)=>{
      if(!Array.isArray(bank)||bank.length!==50){errors.push("Pack "+(packIndex+1)+" must contain exactly 50 questions.");return;}
      bank.forEach((q,questionIndex)=>{
        const label="Pack "+(packIndex+1)+", question "+(questionIndex+1)+": ";
        if(!q.en||!q.vi||!q.hintEn||!q.hintVi||!q.explainEn||!q.explainVi)errors.push(label+"missing bilingual question, hint, or explanation.");
        if(!Array.isArray(q.options)||q.options.length!==4)errors.push(label+"must contain exactly four options.");
        if(!Array.isArray(q.correct)||q.correct.length!==(q.type==="single"?1:2))errors.push(label+"incorrect number of correct answers.");
        if(q.correct.some(n=>!Number.isInteger(n)||n<0||n>=4)||new Set(q.correct).size!==q.correct.length)errors.push(label+"answer key contains an invalid option index.");
        if(q.options&&q.options.some(o=>!o.en||!o.vi||!o.whyEn||!o.whyVi))errors.push(label+"an option is missing bilingual text or explanation.");
      });
    });
    return errors;
  }
  const integrityErrors=auditQuestionBanks();
  if(integrityErrors.length){
    console.error("Quiz content validation failed:",integrityErrors);
    const warning=document.createElement("div");
    warning.className="feedback";warning.setAttribute("role","alert");
    warning.textContent="Quiz content validation failed. Please refresh later; no incomplete pack should be attempted. / Dữ liệu câu hỏi chưa đạt kiểm tra. Vui lòng tải lại sau; không nên làm bộ câu hỏi chưa hoàn chỉnh.";
    $("appMain").prepend(warning);
    document.querySelectorAll("[data-pack]").forEach(b=>b.disabled=true);
  }else{
    console.info("Quiz content validation passed: "+questionBanks.length+" packs × 50 questions.");
  }

  // Keep the latest answer state saved when the learner leaves or backgrounds the page.
  window.addEventListener("pagehide",savePackState);
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&document.body.classList.contains("quiz-active"))savePackState();});
  window.addEventListener("storage",event=>{
    if(event.key===STORAGE_KEY && document.body.classList.contains("quiz-active")){
      const fresh=loadPackState(state.pack);
      if(fresh.submitted||Object.keys(fresh.answers).length>=Object.keys(state.answers).length){
        state.index=fresh.index;state.answers=fresh.answers;state.checked=fresh.checked;state.submitted=fresh.submitted;
        renderQuestion();
      }
    }
  });

  // Correct the old confirmation text: leaving a pack preserves its saved progress.
  $("back").onclick=function(){if(confirm(labels[currentLanguage()].leave))backToPacks();};
  $("restart").onclick=function(){if(confirm(labels[currentLanguage()].restartConfirm))restartCurrentPack();};
  applyLanguage();
})();


/* ===== Original script 3 id="quiz-reliability-v3" ===== */
(function(){
  const version="quiz-ui-v3";
  const langNow=()=>document.body.classList.contains("lang-vi")?"vi":"en";
  const safeText=(en,vi)=>langNow()==="vi"?vi:en;
  const oldRenderPackList=renderPackList;
  renderPackList=function(){
    oldRenderPackList();
    const saved=readStore();
    document.querySelectorAll("#packList [data-pack]").forEach(btn=>{
      const i=Number(btn.dataset.pack),p=saved[i]||{};
      const answered=Object.values(p.answers||{}).filter(a=>Array.isArray(a)&&a.length).length;
      const label=document.createElement("span");
      label.className="pack-progress";
      label.textContent=safeText(answered+"/50 answered",answered+"/50 câu đã trả lời");
      btn.appendChild(label);
      if(p.submitted) btn.setAttribute("aria-label",courses[i].title+" — "+safeText("completed","đã hoàn thành"));
    });
  };

  // A checked answer is immutable; answer explanations are only exposed after the learner locks it.
  const oldCheck=checkCurrent;
  checkCurrent=function(){
    if(state.checked[state.index]) return;
    oldCheck();
    const q=questionBanks[state.pack][state.index];
    if(state.checked[state.index]){
      const status=$("saveStatus");
      if(status)status.textContent=safeText("Answer locked · progress saved","Đã chốt đáp án · tiến độ đã lưu");
      $("revealToggle").disabled=false;
    }
  };

  // Keep the question number rail and completion counter in sync after every navigation.
  const oldRenderNav=renderNav;
  renderNav=function(){
    oldRenderNav();
    const n=Object.keys(state.answers).filter(k=>Array.isArray(state.answers[k])&&state.answers[k].length).length;
    $("navProgress").textContent=safeText(n+"/50 answered",n+"/50 câu đã trả lời");
    document.querySelectorAll("#navgrid button").forEach((b,i)=>{
      const answered=!!(state.answers[i]&&state.answers[i].length);
      b.title=safeText("Question "+(i+1)+(answered?" · answered":""),"Câu "+(i+1)+(answered?" · đã trả lời":""));
      b.setAttribute("aria-current",i===state.index?"step":"false");
    });
  };

  // Prevent accidental submission until all 50 questions have a response.
  const oldUpdateStats=updateStats;
  updateStats=function(){
    oldUpdateStats();
    const count=Object.keys(state.answers).filter(k=>Array.isArray(state.answers[k])&&state.answers[k].length).length;
    $("submit").disabled=state.submitted||count!==50;
    $("submit").title=count===50?safeText("All questions answered. You can finish the exam.","Đã trả lời đủ 50 câu. Có thể hoàn thành bài thi.") : safeText("Answer all 50 questions first ("+count+"/50).","Hãy trả lời đủ 50 câu trước ("+count+"/50).");
  };

  // Validate pack shape and answer keys before exposing it in the selector.
  const originalSelectPack=selectPack;
  selectPack=function(i){
    const bank=questionBanks[i];
    if(!Array.isArray(bank)||bank.length!==50||bank.some(q=>!q||!Array.isArray(q.options)||q.options.length!==4||!Array.isArray(q.correct)||q.correct.length!==(q.type==="multi"?2:1))){
      alert(safeText("This pack did not pass the content check. Please reload the page.","Bộ câu hỏi chưa vượt qua kiểm tra dữ liệu. Vui lòng tải lại trang."));
      return;
    }
    originalSelectPack(i);
    renderPackList();
  };

  // Persist current pack and language as the page is backgrounded or refreshed.
  const persist=()=>{if(document.body.classList.contains("quiz-active"))savePackState();};
  window.addEventListener("pagehide",persist);
  window.addEventListener("beforeunload",persist);
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")persist();});

  // Give the finish control a clear completion state and keep the summary score exact.
  const originalSummary=showSummary;
  showSummary=function(){
    originalSummary();
    const s=scorePack(),percent=Math.round(s/50*100),points=(s*0.2).toFixed(1);
    const stats=$("result").querySelectorAll(".stat b");
    if(stats.length===3){stats[0].textContent=s+"/50";stats[1].textContent=percent+"%";stats[2].textContent=points+"/10";}
  };

  // Initial UI audit: every pack must be exactly 40 single-select and 10 multi-select.
  const problems=[];
  questionBanks.forEach((bank,i)=>{
    if(bank.length!==50){problems.push("pack "+(i+1)+" has "+bank.length+" questions");return;}
    const single=bank.filter(q=>q.type==="single").length;
    const multi=bank.filter(q=>q.type==="multi").length;
    if(single!==40||multi!==10)problems.push("pack "+(i+1)+" has "+single+" single / "+multi+" multi");
    bank.forEach((q,j)=>{
      if(q.options.length!==4||q.correct.some(n=>!Number.isInteger(n)||n<0||n>3)||new Set(q.correct).size!==q.correct.length)problems.push("invalid answer key at pack "+(i+1)+" question "+(j+1));
    });
  });
  if(problems.length){
    console.error("Quiz integrity audit failed",problems);
    const warning=document.createElement("p");
    warning.className="feedback";warning.setAttribute("role","alert");
    warning.textContent=safeText("A content integrity check failed. Please refresh before starting.","Kiểm tra tính toàn vẹn dữ liệu chưa đạt. Vui lòng tải lại trước khi bắt đầu.");
    $("appMain").prepend(warning);
    document.querySelectorAll("#packList button").forEach(b=>b.disabled=true);
  }else{
    console.info("Quiz integrity audit passed: 11 packs, 550 questions, 440 single-select and 110 multi-select.");
  }
  renderPackList();
})();


/* ===== Original script 4 id="quiz-ui-reliability-v4" ===== */
(function(){
  const BACKUP=STORAGE_KEY+"-backup";
  const SESSION=STORAGE_KEY+"-session-backup";
  const parse=(raw)=>{try{const x=JSON.parse(raw||"{}");return x&&typeof x==="object"&&!Array.isArray(x)?x:{};}catch(_){return {};}};
  // Recover the newest saved version of each pack from the primary, backup, or session copy.
  readStore=function(){
    let primary={},backup={},session={};
    try{primary=parse(localStorage.getItem(STORAGE_KEY));backup=parse(localStorage.getItem(BACKUP));}catch(_){}
    try{session=parse(sessionStorage.getItem(SESSION));}catch(_){}
    const merged={};
    [primary,backup,session].forEach(source=>{
      Object.keys(source).forEach(k=>{
        const a=merged[k],b=source[k];
        if(!a||String(b.savedAt||"")>=String(a.savedAt||""))merged[k]=b;
      });
    });
    return merged;
  };
  const previousSave=savePackState;
  savePackState=function(){
    previousSave();
    try{
      const all=readStore();
      all[state.pack]={index:state.index,answers:state.answers,checked:state.checked,submitted:state.submitted,savedAt:new Date().toISOString(),schemaVersion:4};
      const raw=JSON.stringify(all);
      try{localStorage.setItem(BACKUP,raw);localStorage.setItem(STORAGE_KEY,raw);}catch(_){}
      try{sessionStorage.setItem(SESSION,raw);}catch(_){}
      const status=$("saveStatus");
      if(status)status.textContent=document.body.classList.contains("lang-vi")?"Đã lưu tiến độ trên thiết bị này":"Progress saved on this device";
    }catch(e){console.warn("Progress backup failed",e);}
  };
  // Keep the navigation and status controls accessible and consistent at every viewport.
  const updateLabel=()=>{
    const vi=document.body.classList.contains("lang-vi");
    const reveal=$("revealToggle");
    if(reveal)reveal.textContent=state.revealed?(vi?"Ẩn đáp án":"Hide answers"):(vi?"Hiện đáp án":"Reveal answers");
    const status=$("saveStatus");
    if(status&&!status.textContent)status.textContent=vi?"Tiến độ được lưu tự động trên thiết bị này":"Progress is saved automatically on this device";
  };
  const priorApply=applyLanguage;
  applyLanguage=function(){priorApply();updateLabel();};
  // Only permit reveal once at least one answer has been locked; each question remains locked.
  const priorCheck=checkCurrent;
  checkCurrent=function(){
    priorCheck();
    if(state.checked[state.index]){
      $("revealToggle").disabled=false;
      const status=$("saveStatus");
      if(status)status.textContent=document.body.classList.contains("lang-vi")?"Đã chốt câu trả lời và lưu tiến độ":"Answer locked and progress saved";
    }
  };
  // Refresh the pack picker and summary actions in the selected interface language.
  const priorBack=backToPacks;
  backToPacks=function(){savePackState();priorBack();document.body.classList.remove("review-mode");$("revealToggle").disabled=true;};
  // Make answer review available only after all 50 questions have been submitted.
  const priorReview=showReview;
  showReview=function(){if(!state.submitted)return;priorReview();};
  updateLabel();
})();


/* ===== Original script 5 id="quiz-reveal-fix-v5" ===== */
(function(){
  // Reveal is controlled per question: locking one question is enough.
  const button=$("revealToggle");
  if(!button)return;
  const refreshReveal=()=>{
    const canReveal=!!state.submitted||!!state.checked[state.index];
    button.disabled=!canReveal;
    const vi=document.body.classList.contains("lang-vi");
    button.textContent=state.revealed?(vi?"Ẩn đáp án":"Hide answers"):(vi?"Hiện đáp án":"Reveal answers");
    button.title=canReveal
      ?(vi?"Hiện hoặc ẩn đáp án và giải thích của câu đã chốt":"Show or hide the answer and explanation for this locked question")
      :(vi?"Hãy chốt câu trả lời của câu hiện tại để xem đáp án":"Lock this question to reveal its answer");
  };
  const oldRenderQuestion=renderQuestion;
  renderQuestion=function(){
    oldRenderQuestion();
    refreshReveal();
  };
  const oldApplyLanguage=applyLanguage;
  applyLanguage=function(){
    oldApplyLanguage();
    refreshReveal();
  };
  button.onclick=function(){
    if(!state.submitted&&!state.checked[state.index])return;
    state.revealed=!state.revealed;
    renderQuestion();
  };
  const oldUpdateStats=updateStats;
  updateStats=function(){
    oldUpdateStats();
    refreshReveal();
  };
  refreshReveal();
})();


/* ===== Original script 6 id="quiz-reveal-fix-v6" ===== */
(function(){
  const btn=$("revealToggle");
  if(!btn)return;
  const sync=()=>{
    const active=document.body.classList.contains("quiz-active");
    btn.disabled=!active;
    const vi=document.body.classList.contains("lang-vi");
    btn.textContent=state.revealed?(vi?"Ẩn đáp án":"Hide answers"):(vi?"Hiện đáp án":"Reveal answers");
    btn.setAttribute("aria-disabled",String(!active));
  };
  const baseRender=renderQuestion;
  renderQuestion=function(){baseRender();sync();};
  const baseStats=updateStats;
  updateStats=function(){baseStats();sync();};
  const baseLanguage=applyLanguage;
  applyLanguage=function(){baseLanguage();sync();};
  const baseSelect=selectPack;
  selectPack=function(i){baseSelect(i);sync();};
  const baseBack=backToPacks;
  backToPacks=function(){baseBack();sync();};
  btn.onclick=function(){
    if(!document.body.classList.contains("quiz-active"))return;
    // Reveal the current question immediately; revealing also locks it to prevent changing an exposed answer.
    if(!state.checked[state.index])state.checked[state.index]=true;
    state.revealed=!state.revealed;
    savePackState();
    renderQuestion();
  };
  sync();
})();


/* ===== Original script 7 id="quiz-final-behavior-v7" ===== */
(function(){
  const BACKUP_KEY=STORAGE_KEY+"-backup";
  const SESSION_KEY=STORAGE_KEY+"-session-backup";
  const isVi=()=>document.body.classList.contains("lang-vi");
  const label=(en,vi)=>isVi()?vi:en;
  const completed=()=>Object.keys(state.checked||{}).filter(k=>state.checked[k]&&Array.isArray(state.answers[k])&&state.answers[k].length>0).length;
  const answered=()=>Object.keys(state.answers||{}).filter(k=>Array.isArray(state.answers[k])&&state.answers[k].length>0).length;

  // A question is complete only after its answer has been explicitly locked.
  const previousStats=updateStats;
  updateStats=function(){
    previousStats();
    const done=completed(),selectedCount=answered();
    $("answered").textContent=done+"/50";
    $("navProgress").textContent=label(done+"/50 completed",done+"/50 câu đã chốt");
    $("progressBar").style.width=(done/50*100)+"%";
    $("submit").disabled=!!state.submitted||done!==50;
    $("submit").title=done===50
      ?label("All 50 answers are locked. Finish the exam.","Đã chốt đủ 50 câu. Có thể hoàn thành bài thi.")
      :label("Lock every answer before finishing ("+done+"/50).","Hãy chốt từng câu trước khi hoàn thành ("+done+"/50).");
    if(!state.submitted){
      $("score").textContent="—";
      $("accuracy").textContent="—";
    }
    const save=$("saveStatus");
    if(save&&!save.textContent)save.textContent=label("Progress is saved on this device.","Tiến độ được lưu trên thiết bị này.");
  };

  // Only the current locked question can reveal its answer; the reveal button never locks it implicitly.
  const previousRender=renderQuestion;
  renderQuestion=function(){
    previousRender();
    const canReveal=!!state.submitted||!!state.checked[state.index];
    $("revealToggle").disabled=!canReveal;
    $("revealToggle").textContent=state.revealed?label("Hide answer","Ẩn đáp án"):label("Reveal answer","Hiện đáp án");
    $("revealToggle").title=canReveal
      ?label("Show or hide the answer and explanation for this question.","Hiện hoặc ẩn đáp án và giải thích của câu này.")
      :label("Lock your answer first to reveal it.","Hãy chốt câu trả lời trước khi xem đáp án.");
    $("check").textContent=state.checked[state.index]?label("Answer locked","Đã chốt trả lời"):label("Lock answer","Chốt trả lời");
    $("submit").disabled=!!state.submitted||completed()!==50;
  };
  $("revealToggle").onclick=function(){
    if(!state.submitted&&!state.checked[state.index])return;
    state.revealed=!state.revealed;
    renderQuestion();
  };

  // Submission requires all 50 questions to be answered and locked.
  const previousSubmit=submitPack;
  submitPack=function(){
    if(completed()!==50){
      alert(label("Please answer and lock all 50 questions before finishing.","Vui lòng trả lời và chốt đủ 50 câu trước khi hoàn thành."));
      return;
    }
    previousSubmit();
  };

  // Keep all local recovery copies synchronized and prevent stale backups from restoring a restarted pack.
  const previousSave=savePackState;
  savePackState=function(){
    previousSave();
    try{
      const store=readStore();
      store[state.pack]={index:state.index,answers:state.answers,checked:state.checked,submitted:state.submitted,savedAt:new Date().toISOString(),schemaVersion:7};
      const raw=JSON.stringify(store);
      try{localStorage.setItem(STORAGE_KEY,raw);}catch(_){}
      try{localStorage.setItem(BACKUP_KEY,raw);}catch(_){}
      try{sessionStorage.setItem(SESSION_KEY,raw);}catch(_){}
      const status=$("saveStatus");
      if(status)status.textContent=label("Saved on this device · "+completed()+"/50 locked","Đã lưu trên thiết bị · "+completed()+"/50 câu đã chốt");
    }catch(e){console.warn("Could not synchronize quiz recovery copies.",e);}
  };

  const previousRestart=restartCurrentPack;
  restartCurrentPack=function(){
    try{
      [STORAGE_KEY,BACKUP_KEY].forEach(key=>{
        const raw=localStorage.getItem(key);
        let obj={};try{obj=JSON.parse(raw||"{}")||{};}catch(_){}
        delete obj[state.pack];
        localStorage.setItem(key,JSON.stringify(obj));
      });
    }catch(e){console.warn("Local restart cleanup warning.",e);}
    try{
      const raw=sessionStorage.getItem(SESSION_KEY);
      let obj={};try{obj=JSON.parse(raw||"{}")||{};}catch(_){}
      delete obj[state.pack];
      sessionStorage.setItem(SESSION_KEY,JSON.stringify(obj));
    }catch(_){}
    previousRestart();
    $("saveStatus").textContent=label("New attempt started.","Đã bắt đầu lượt làm bài mới.");
  };

  // Returning to the library preserves progress; it does not delete the learner's answers.
  $("back").onclick=function(){
    if(confirm(label("Return to the pack list? Your progress will be saved.","Quay lại danh sách pack? Tiến độ của bạn sẽ được lưu."))){
      savePackState();
      backToPacks();
    }
  };

  // Rebuild the pack cards with a clear progress indicator.
  const previousPackList=renderPackList;
  renderPackList=function(){
    previousPackList();
    const data=readStore();
    document.querySelectorAll("#packList [data-pack]").forEach(btn=>{
      const i=Number(btn.dataset.pack),p=data[i]||{};
      const done=Object.keys(p.checked||{}).filter(k=>p.checked[k]&&p.answers&&Array.isArray(p.answers[k])&&p.answers[k].length).length;
      const old=btn.querySelector(".pack-progress");if(old)old.remove();
      const progress=document.createElement("span");
      progress.className="pack-progress";
      progress.textContent=label(done+"/50 locked",done+"/50 câu đã chốt");
      btn.appendChild(progress);
    });
  };

  // Translate the remaining dynamic labels and preserve the selected language.
  const previousLanguage=applyLanguage;
  applyLanguage=function(){
    previousLanguage();
    $("revealToggle").textContent=state.revealed?label("Hide answer","Ẩn đáp án"):label("Reveal answer","Hiện đáp án");
    if($("questionNav h3"))$("questionNav h3").textContent=label("Questions","Danh sách câu hỏi");
    if($("toggleHints"))$("toggleHints").textContent=label("Hint","Gợi ý");
    if($("prev"))$("prev").textContent=label("← Previous","← Câu trước");
    if($("next"))$("next").textContent=label("Next →","Câu sau →");
    if($("check"))$("check").textContent=state.checked[state.index]?label("Answer locked","Đã chốt trả lời"):label("Lock answer","Chốt trả lời");
    if($("submit"))$("submit").textContent=label("Finish exam","Hoàn thành bài thi");
    if($("endExam"))$("endExam").textContent=label("End exam","Kết thúc bài thi");
    if($("retryExam"))$("retryExam").textContent=label("Retake exam","Làm lại bài thi");
    if($("reviewExam"))$("reviewExam").textContent=label("Review exam","Xem lại bài thi");
    if($("result").querySelector("h2"))$("result").querySelector("h2").textContent=label("Exam summary","Tổng kết bài thi");
    if($("result").querySelectorAll(".stat .small").length===3){
      const a=$("result").querySelectorAll(".stat .small");
      a[0].textContent=label("Correct answers","Số câu đúng");
      a[1].textContent=label("Accuracy","Tỷ lệ đúng");
      a[2].textContent=label("Points earned","Điểm đạt được");
    }
  };

  // Recalculate the score using exact 0.2-point increments and present a stable 10-point scale.
  const previousSummary=showSummary;
  showSummary=function(){
    previousSummary();
    const score=scorePack(),accuracy=Math.round(score/50*100),points=(score*0.2).toFixed(1);
    const stats=$("result").querySelectorAll(".stat b");
    if(stats.length===3){
      stats[0].textContent=score+"/50";
      stats[1].textContent=accuracy+"%";
      stats[2].textContent=points+"/10";
    }
    const p=$("result").querySelector("p");
    if(p)p.textContent=label("Each correct answer earns 0.2 points.","Mỗi câu trả lời đúng được 0,2 điểm.");
    $("summaryActions").hidden=false;
  };

  // Ensure language changes do not leave reveal enabled for an unanswered question.
  const priorApply=applyLanguage;
  applyLanguage=function(){
    priorApply();
    const canReveal=!!state.submitted||!!state.checked[state.index];
    $("revealToggle").disabled=!canReveal;
  };

  // Audit the full bank before the user can enter any pack.
  const integrity=[];
  if(courses.length!==11||questionBanks.length!==11)integrity.push("Expected 11 packs.");
  questionBanks.forEach((bank,i)=>{
    if(!Array.isArray(bank)||bank.length!==50){integrity.push("Pack "+(i+1)+" does not have 50 questions.");return;}
    const one=bank.filter(q=>q.type==="single").length,multi=bank.filter(q=>q.type==="multi").length;
    if(one!==40||multi!==10)integrity.push("Pack "+(i+1)+" has an invalid single/multi split.");
    bank.forEach((q,j)=>{
      if(!q.en||!q.vi||!q.hintEn||!q.hintVi||!q.explainEn||!q.explainVi)integrity.push("Missing bilingual text at "+(i+1)+"/"+(j+1));
      if(!Array.isArray(q.options)||q.options.length!==4)integrity.push("Invalid options at "+(i+1)+"/"+(j+1));
      if(!Array.isArray(q.correct)||q.correct.length!==(q.type==="multi"?2:1)||q.correct.some(x=>!Number.isInteger(x)||x<0||x>3))integrity.push("Invalid answer key at "+(i+1)+"/"+(j+1));
    });
  });
  if(integrity.length){
    console.error("Quiz bank audit failed",integrity);
    const alertBox=document.createElement("div");
    alertBox.className="feedback";alertBox.setAttribute("role","alert");
    alertBox.textContent=label("A quiz content check failed. Please reload before starting.","Dữ liệu câu hỏi chưa vượt qua kiểm tra. Vui lòng tải lại trước khi làm bài.");
    $("appMain").prepend(alertBox);
    document.querySelectorAll("#packList button").forEach(b=>b.disabled=true);
  }else{
    console.info("Final quiz audit passed: 11 packs / 550 questions / 440 single-select / 110 multi-select.");
  }

  // Restore the reveal control's correct state after initial render.
  const baseSelect=selectPack;
  selectPack=function(i){baseSelect(i);$("revealToggle").disabled=!state.submitted&&!state.checked[state.index];};
  const baseBack=backToPacks;
  backToPacks=function(){savePackState();baseBack();$("revealToggle").disabled=true;};
  renderPackList();
  updateStats();
  applyLanguage();
})();


/* ===== Original script 8 id="quiz-result-flow-v9" ===== */
(function(){
  let countdown=null;
  let secondsLeft=10;
  let finishing=false;
  const tr=(en,vi)=>document.body.classList.contains("lang-vi")?vi:en;
  const el=id=>document.getElementById(id);

  function clearCountdown(){
    if(countdown!==null){clearInterval(countdown);countdown=null;}
    finishing=false;
  }
  function setButtonLabels(){
    el("endExam").textContent=tr("End exam","Kết thúc bài thi");
    el("retryExam").textContent=tr("Retake exam","Làm lại bài thi");
    el("reviewExam").textContent=tr("Review exam","Xem lại bài thi");
  }
  function restoreExamScreen(){
    el("questionView").hidden=false;
    el("result").hidden=true;
    el("result").classList.remove("waiting-result");
    el("review").hidden=true;
    el("summaryActions").hidden=true;
    document.body.classList.remove("review-mode");
  }
  function renderWaiting(){
    const result=el("result");
    result.hidden=false;
    result.classList.add("waiting-result");
    result.innerHTML="";
    const spinner=document.createElement("div");
    spinner.className="wait-spinner";
    spinner.setAttribute("aria-hidden","true");
    const heading=document.createElement("h2");
    heading.textContent=tr("Your answers have been submitted","Đã hoàn thành bài thi");
    const message=document.createElement("p");
    message.textContent=tr(
      "Your result is being prepared. You will be redirected to the summary in",
      "Hệ thống đang tổng hợp kết quả. Bạn sẽ được chuyển đến phần tổng kết sau"
    );
    const counter=document.createElement("div");
    counter.className="wait-count";
    counter.id="resultCountdown";
    counter.setAttribute("aria-live","polite");
    counter.textContent=String(secondsLeft);
    const note=document.createElement("div");
    note.className="wait-note";
    note.textContent=tr("Please wait a moment…","Vui lòng chờ trong giây lát…");
    result.append(spinner,heading,message,counter,note);
  }
  function showFinalSummary(){
    clearCountdown();
    el("questionView").hidden=true;
    el("review").hidden=true;
    document.body.classList.remove("review-mode");
    el("result").classList.remove("waiting-result");
    el("result").hidden=false;
    showSummary();
    const score=scorePack();
    const accuracy=Math.round(score/50*100);
    const points=(score*0.2).toFixed(1);
    const stats=el("result").querySelectorAll(".stat b");
    if(stats.length>=3){
      stats[0].textContent=score+"/50";
      stats[1].textContent=accuracy+"%";
      stats[2].textContent=points+"/10";
    }
    const labels=el("result").querySelectorAll(".stat .small");
    if(labels.length>=3){
      labels[0].textContent=tr("Correct answers","Số câu đúng");
      labels[1].textContent=tr("Accuracy","Tỷ lệ đúng");
      labels[2].textContent=tr("Points earned","Điểm đạt được");
    }
    const note=el("result").querySelector("p");
    if(note)note.textContent=tr("Each correct answer earns 0.2 points.","Mỗi câu trả lời đúng được 0,2 điểm.");
    el("summaryActions").hidden=false;
    setButtonLabels();
    el("result").scrollIntoView({behavior:"smooth",block:"start"});
  }
  function beginWaiting(){
    clearCountdown();
    secondsLeft=10;
    el("questionView").hidden=true;
    el("review").hidden=true;
    el("summaryActions").hidden=true;
    document.body.classList.remove("review-mode");
    renderWaiting();
    countdown=setInterval(()=>{
      secondsLeft=Math.max(0,secondsLeft-1);
      const counter=el("resultCountdown");
      if(counter)counter.textContent=String(secondsLeft);
      if(secondsLeft===0)showFinalSummary();
    },1000);
  }

  const previousSubmit=submitPack;
  submitPack=function(){
    if(state.submitted)return;
    const locked=Object.keys(state.checked||{}).filter(k=>
      state.checked[k] && Array.isArray(state.answers[k]) && state.answers[k].length>0
    ).length;
    if(locked!==50){
      alert(tr("Please answer and lock all 50 questions before finishing.","Vui lòng trả lời và chốt đủ 50 câu trước khi hoàn thành."));
      return;
    }
    previousSubmit();
    if(state.submitted)beginWaiting();
  };

  const previousShowSummary=showSummary;
  showSummary=function(){
    previousShowSummary();
    const score=scorePack();
    const stats=el("result").querySelectorAll(".stat b");
    if(stats.length>=3){
      stats[0].textContent=score+"/50";
      stats[1].textContent=Math.round(score/50*100)+"%";
      stats[2].textContent=(score*0.2).toFixed(1)+"/10";
    }
    el("summaryActions").hidden=false;
    setButtonLabels();
  };

  const previousSelect=selectPack;
  selectPack=function(i){
    clearCountdown();
    restoreExamScreen();
    previousSelect(i);
    if(state.submitted){
      el("questionView").hidden=true;
      el("result").hidden=false;
      el("summaryActions").hidden=false;
      setButtonLabels();
    }
  };
  const previousRestart=restartCurrentPack;
  restartCurrentPack=function(){
    clearCountdown();
    restoreExamScreen();
    previousRestart();
    el("questionView").hidden=false;
    el("result").hidden=true;
    el("summaryActions").hidden=true;
    el("review").hidden=true;
  };
  const previousBack=backToPacks;
  backToPacks=function(){
    clearCountdown();
    previousBack();
    restoreExamScreen();
  };

  el("endExam").onclick=function(){
    if(!state.submitted)return;
    if(confirm(tr(
      "End this exam and return to the pack list? Your result will remain saved.",
      "Kết thúc bài thi và quay lại danh sách bộ câu hỏi? Kết quả vẫn được lưu."
    ))){
      backToPacks();
    }
  };
  el("retryExam").onclick=function(){
    if(!state.submitted)return;
    if(confirm(tr(
      "Start this pack again? The current attempt will be cleared.",
      "Làm lại bộ câu hỏi này? Lượt làm hiện tại sẽ được xóa."
    ))){
      restartCurrentPack();
    }
  };
  el("reviewExam").onclick=function(){
    if(!state.submitted)return;
    el("result").hidden=true;
    el("summaryActions").hidden=true;
    el("review").hidden=false;
    showReview();
    let back=el("reviewBackSummary");
    if(!back){
      back=document.createElement("button");
      back.id="reviewBackSummary";
      back.className="primary";
      back.type="button";
      el("review").prepend(back);
    }
    back.textContent=tr("Back to summary","Quay lại tổng kết");
    back.onclick=function(){
      el("review").hidden=true;
      document.body.classList.remove("review-mode");
      el("result").hidden=false;
      el("summaryActions").hidden=false;
      el("result").scrollIntoView({behavior:"smooth",block:"start"});
    };
    el("review").scrollIntoView({behavior:"smooth",block:"start"});
  };

  const previousLanguage=applyLanguage;
  applyLanguage=function(){
    previousLanguage();
    setButtonLabels();
    if(el("result").classList.contains("waiting-result"))renderWaiting();
    if(el("result").hidden===false && state.submitted && !el("result").classList.contains("waiting-result")){
      const labels=el("result").querySelectorAll(".stat .small");
      if(labels.length>=3){
        labels[0].textContent=tr("Correct answers","Số câu đúng");
        labels[1].textContent=tr("Accuracy","Tỷ lệ đúng");
        labels[2].textContent=tr("Points earned","Điểm đạt được");
      }
    }
    const back=el("reviewBackSummary");
    if(back)back.textContent=tr("Back to summary","Quay lại tổng kết");
  };

  // The first script assigned the old function directly to onclick.
  // Rebind after wrappers so lock validation and the 10-second waiting flow run.
  el("submit").onclick=function(event){
    if(event)event.preventDefault();
    submitPack();
  };

  // Restore a submitted attempt directly to its summary after a page reload.
  if(state.submitted){
    clearCountdown();
    el("questionView").hidden=true;
    el("result").hidden=false;
    el("summaryActions").hidden=false;
    showSummary();
  }else{
    el("summaryActions").hidden=true;
  }
  setButtonLabels();
})();
